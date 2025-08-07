using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using Zylog_Domain.Extensions;
using OfficeOpenXml;
using Microsoft.AspNetCore.Http;
using System.IO;

namespace Zylog_Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class WarehouseController : ControllerBase
    {
        private readonly IWarehouse _warehouseRepository;
        private readonly IMapper _mapper;
        public WarehouseController(IWarehouse warehouseRepository, IMapper mapper)
        {
            _warehouseRepository = warehouseRepository;
            _mapper = mapper;
        }
        [HttpGet("ShowWarehouseMasterList")]
        public async Task<ActionResult> ShowWarehouseMasterList([FromQuery] ParameterParams parameterParams)
        {
            var result = await _warehouseRepository.GetWarehouseMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                var fileBytes = (byte[])result;
                var fileName = $"Warehouse_{DateTime.Now:dd/MM/yyyy}.xlsx";
                return File(fileBytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", fileName);
            }
            var pagedList = (PagedList<WarehouseDto>)result;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddWarehouseMaster")]
        public async Task<ActionResult> AddWarehouseMaster(WarehouseDto dto)
        {
            _warehouseRepository.AddWarehouseMaster(dto);
            if (await _warehouseRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Warehouse Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        }
        [HttpGet("ShowWarehouseMasterDetails/{Id}")]
        public async Task<ActionResult> GetWarehouseDetailsById(int Id)
        {
            return Ok(await _warehouseRepository.GetWarehouseMasterById(Id));
        }
        [HttpGet("GetWarehouseByDetails/{Id}")]
        public async Task<ActionResult> GetWarehouseByDetails(int Id)
        {
             var warehouse = await _warehouseRepository.GetWarehouseById(Id);
    
    if (warehouse == null)
        return NotFound(); // Or: return Ok(null);

    return Ok(warehouse);
        }
        [HttpPost("UpdateWarehouseMasterDetails")]
        public async Task<ActionResult> UpdateWarehouseDetails(WarehouseDto dto)
        {
            var data = await _warehouseRepository.GetWarehouseMasterById(dto.WarehouseId);
            _mapper.Map(dto, data);
            data.IsActive = true;
            _warehouseRepository.UpdateWarehouseMaster(data);
            if (await _warehouseRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Warehouse Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }
        [HttpPost("DeleteWarehouseMasterDetails/{Id}")]
        public async Task<ActionResult> DeleteWarehouseDetails(int Id)
        {
            var data = await _warehouseRepository.GetWarehouseMasterById(Id);
            _warehouseRepository.DeleteWarehouseMaster(data);
            if (await _warehouseRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Warehouse Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
        [HttpPost("ImportWarehouseExcel")]
        public async Task<IActionResult> ImportWarehouseExcel(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest("No file uploaded.");

            var imported = new List<WarehouseDto>();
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
                            var dto = new WarehouseDto
                            {
                                WarehouseCode = worksheet.Cell(row, 1).GetString()?.Trim(),
                                WarehouseName = worksheet.Cell(row, 2).GetString()?.Trim(),
                                Street = worksheet.Cell(row, 3).GetString()?.Trim(),
                                Block = worksheet.Cell(row, 4).GetString()?.Trim(),
                                ZipCode = worksheet.Cell(row, 5).GetString()?.Trim(),
                                City = worksheet.Cell(row, 6).GetString()?.Trim(),
                                County = worksheet.Cell(row, 7).GetString()?.Trim(),
                                Country_Region = worksheet.Cell(row, 8).GetString()?.Trim(),
                                State = worksheet.Cell(row, 9).GetString()?.Trim(),
                                Location = int.TryParse(worksheet.Cell(row, 10).GetString()?.Trim(), out var loc) ? loc : 0,
                                BusinessPlaceID = int.TryParse(worksheet.Cell(row, 11).GetString()?.Trim(), out var bp) ? bp : 0,
                                WHSMapping = worksheet.Cell(row, 12).GetString()?.Trim(),
                                IsActive = true
                            };
                            _warehouseRepository.AddWarehouseMaster(dto);
                            imported.Add(dto);
                            successRecords.Add($"{dto.WarehouseName} ({dto.WarehouseCode})");
                        }
                        catch (Exception ex)
                        {
                            failedRows.Add(new { Row = row, Reason = "Exception: " + ex.Message });
                            continue;
                        }
                    }
                }
            }
            var saved = await _warehouseRepository.SaveAllAsync();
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