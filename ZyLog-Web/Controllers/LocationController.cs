using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using Zylog_Domain.Extensions;

namespace Zylog_Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LocationController : ControllerBase
    {
        private readonly ILocation _locationRepository;
        private readonly IMapper _mapper;
        public LocationController(ILocation locationRepository, IMapper mapper)
        {
            _locationRepository = locationRepository;
            _mapper = mapper;
        }
        [HttpGet("ShowLocationMasterList")]
        public async Task<ActionResult> ShowLocationMasterList([FromQuery] ParameterParams parameterParams)
        {
            var result = await _locationRepository.GetLocationMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                var fileBytes = (byte[])result;
                var fileName = $"Location_{DateTime.Now:dd/MM/yyyy}.xlsx";
                return File(fileBytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", fileName);
            }
            var pagedList = (PagedList<LocationDto>)result;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddLocationMaster")]
        public async Task<ActionResult> AddLocationMaster(LocationDto dto)
        {
            _locationRepository.AddLocationMaster(dto);
            if (await _locationRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Location Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        }
        [HttpGet("ShowLocationMasterDetails/{Id}")]
        public async Task<ActionResult> GetLocationDetailsById(int Id)
        {
            return Ok(await _locationRepository.GetLocationMasterById(Id));
        } 
        [HttpPost("UpdateLocationMasterDetails")]
        public async Task<ActionResult> UpdateLocationDetails(LocationDto dto)
        {
            var data = await _locationRepository.GetLocationMasterById(dto.LocationId);
            _mapper.Map(dto, data);
            data.IsActive = true;
            _locationRepository.UpdateLocationMaster(data);
            if (await _locationRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Location Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }
        [HttpPost("DeleteLocationMasterDetails/{Id}")]
        public async Task<ActionResult> DeleteLocationDetails(int Id)
        {
            var data = await _locationRepository.GetLocationMasterById(Id);
            _locationRepository.DeleteLocationMaster(data);
            if (await _locationRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Location Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
        [HttpPost("ImportLocationExcel")]
        public async Task<IActionResult> ImportLocationExcel(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest("No file uploaded.");

            var imported = new List<LocationDto>();
            var failedRows = new List<object>();
            var successRecords = new List<string>();

            using (var stream = new MemoryStream())
            {
                await file.CopyToAsync(stream);
                using (var workbook = new ClosedXML.Excel.XLWorkbook(stream))
                {
                    var worksheet = workbook.Worksheets.FirstOrDefault();
                    if (worksheet == null)
                        return BadRequest("No worksheet found in Excel file.");

                    int rowCount = worksheet.LastRowUsed().RowNumber();

                    for (int row = 2; row <= rowCount; row++)
                    {
                        try
                        {
                            var dto = new LocationDto
                            {
                                LocationCode = int.TryParse(worksheet.Cell(row, 1).GetString()?.Trim(), out var locCode) ? locCode : 0,
                                Name = worksheet.Cell(row, 2).GetString()?.Trim(),
                                Street = worksheet.Cell(row, 3).GetString()?.Trim(),
                                Block = worksheet.Cell(row, 4).GetString()?.Trim(),
                                ZipCode = worksheet.Cell(row, 5).GetString()?.Trim(),
                                City = worksheet.Cell(row, 6).GetString()?.Trim(),
                                Country_Region = worksheet.Cell(row, 7).GetString()?.Trim(),
                                State = worksheet.Cell(row, 8).GetString()?.Trim(),
                                Building_Floor_Room = worksheet.Cell(row, 9).GetString()?.Trim(),
                                IsActive = true
                            };
                            _locationRepository.AddLocationMaster(dto);
                            imported.Add(dto);
                            successRecords.Add($"{dto.Name} ({dto.LocationCode})");
                        }
                        catch (Exception ex)
                        {
                            failedRows.Add(new { Row = row, Reason = "Exception: " + ex.Message });
                            continue;
                        }
                    }
                }
            }
            var saved = await _locationRepository.SaveAllAsync();
            return Ok(new
            {
                Success = saved,
                ImportedCount = imported.Count,
                FailedCount = failedRows.Count,
                SuccessRecords = successRecords,
                FailedRecords = failedRows
            });
        }
    }
} 