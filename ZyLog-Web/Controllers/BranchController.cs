using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using Zylog_Domain.Extensions;
using Zylog_Domain.Repositories;
using System.Drawing.Imaging;
using QRCoder;

namespace Zylog_Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BranchController : ControllerBase
    {
        private readonly IBranch _branchRepository;
        private readonly IMapper _mapper;
        public BranchController(IBranch branchRepository, IMapper mapper)
        {
            _branchRepository = branchRepository;
            _mapper = mapper;
        }
        [HttpGet("ShowBranchMasterList")]
        public async Task<ActionResult> ShowBranchMasterList([FromQuery] ParameterParams parameterParams)
        {
            var result = await _branchRepository.GetBranchMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                var fileBytes = (byte[])result;
                var fileName = $"Branch_{DateTime.Now:dd/MM/yyyy}.xlsx";
                return File(fileBytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", fileName);
            }
            var pagedList = (PagedList<BranchDto>)result;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddBranchMaster")]
        public async Task<ActionResult> AddBranchMaster(BranchDto branchDto)
        {
            //if (await _branchRepository.BranchNameExistsAsync(branchDto.BranchName))
            //{
            //    return BadRequest(new { Status = 409, Message = "Branch name already exists" });
            //}
            
            _branchRepository.AddBranchMaster(branchDto);
            if (await _branchRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Branch Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        }
        [HttpGet("ShowBranchMasterDetails/{Id}")]
        public async Task<ActionResult> GetBranchDetailsById(int Id)
        {
            return Ok(await _branchRepository.GetBranchMasterById(Id));
        }
        [HttpGet("GetBranchByDetails/{Id}")]
        public async Task<ActionResult> GetBranchByDetails(int Id)
        {
            return Ok(await _branchRepository.GetBranchById(Id));
        }
        [HttpPost("UpdateBranchMasterDetails")]
        public async Task<ActionResult> UpdateBranchDetails(BranchDto branchDto)
        {
            var data = await _branchRepository.GetBranchMasterById(branchDto.BrId);
            _mapper.Map(branchDto, data);
            data.IsActive = true;
            _branchRepository.UpdateBranchMaster(data);
            if (await _branchRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Branch Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }
        [HttpPost("DeleteBranchMasterDetails/{Id}")]
        public async Task<ActionResult> DeleteBranchDetails(int Id)
        {
            var data = await _branchRepository.GetBranchMasterById(Id);
            _branchRepository.DeleteBranchMaster(data);
            if (await _branchRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Branch Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
        [HttpPost("ImportBranchExcel/{companyId}")]
        public async Task<IActionResult> ImportBranchExcel(IFormFile file, int companyId)
        {
            if (file == null || file.Length == 0)
                return BadRequest("No file uploaded.");

            var imported = new List<BranchDto>();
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
                            var dto = new BranchDto
                            {
                                BranchName = worksheet.Cell(row, 1).GetString()?.Trim(),
                                CompanyName = worksheet.Cell(row, 2).GetString()?.Trim(),
                                BranchNameForeign = worksheet.Cell(row, 3).GetString()?.Trim(),
                                Address = worksheet.Cell(row, 4).GetString()?.Trim(),
                                Street = worksheet.Cell(row, 5).GetString()?.Trim(),
                                StreetNo = worksheet.Cell(row, 6).GetString()?.Trim(),
                                BuildingFloorRoom = worksheet.Cell(row, 7).GetString()?.Trim(),
                                ZipCode = worksheet.Cell(row, 8).GetString()?.Trim(),
                                Block = worksheet.Cell(row, 9).GetString()?.Trim(),
                                City = worksheet.Cell(row, 10).GetString()?.Trim(),
                                State = worksheet.Cell(row, 11).GetString()?.Trim(),
                                CountryRegion = worksheet.Cell(row, 12).GetString()?.Trim(),
                                IsActive = true,
                                CompanyId = companyId,
                            };
                            _branchRepository.AddBranchMaster(dto);
                            imported.Add(dto);
                            successRecords.Add($"{dto.BranchName} ({dto.CompanyName})");
                        }
                        catch (Exception ex)
                        {
                            failedRows.Add(new { Row = row, Reason = "Exception: " + ex.Message });
                            continue;
                        }
                    }
                }
            }
            var saved = await _branchRepository.SaveAllAsync();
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