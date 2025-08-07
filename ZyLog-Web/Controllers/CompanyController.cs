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
    public class CompanyController : ControllerBase
    {
        private readonly ICompany _companyRepository;
        private readonly IMapper _mapper;
        public CompanyController(ICompany companyRepository, IMapper mapper)
        {
            _companyRepository = companyRepository;
            _mapper = mapper;
        }

        [HttpGet("ShowCompanyMasterList")]
        public async Task<ActionResult> ShowCompanyMasterList([FromQuery] ParameterParams parameterParams)
        {
            var result = await _companyRepository.GetCompanyMasterListDetails(parameterParams);

            if (parameterParams.Isexceldownload)
            {
                var fileBytes = (byte[])result;
                var fileName = $"Company_{DateTime.Now:dd/MM/yyyy}.xlsx";

                return File(fileBytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", fileName);
            }

            var pagedList = (PagedList<CompanyDto>)result;

            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);

            return Ok(pagedList);
        }

        [HttpPost("AddCompanyMaster")]
        public async Task<ActionResult> AddCompanyMaster(CompanyDto companyDto)
        {
            //if (await _companyRepository.CompanyNameExistsAsync(companyDto.CompanyName))
            //{
            //    return BadRequest(new { Status = 409, Message = "Company name already exists" });
            //}

            _companyRepository.AddCompanyMaster(companyDto);

            if (await _companyRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Company Added Successfully" });
            }

            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        }

        [HttpGet("ShowCompanyMasterDetails/{Id}")]
        public async Task<ActionResult> GetCompanyDetailsById(int Id)
        {
            return Ok(await _companyRepository.GetCompanyMasterById(Id));
        }

        [HttpPost("UpdateCompanyMasterDetails")]
        public async Task<ActionResult> UpdateCompanyDetails(CompanyDto companyDto)
        {
            var data = await _companyRepository.GetCompanyMasterById(companyDto.CompanyId);
            _mapper.Map(companyDto, data);
            data.IsActive = true;
            _companyRepository.UpdateCompanyMaster(data);
            if (await _companyRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Company Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }
        [HttpPost("DeleteCompanyMasterDetails/{Id}")]
        public async Task<ActionResult> DeleteCompanyDetails(int Id)
        {
            var data = await _companyRepository.GetCompanyMasterById(Id);
            _companyRepository.DeleteCompanyMaster(data);
            if (await _companyRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Company Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }

        [HttpPost("ImportCompanyExcel")]
        public async Task<IActionResult> ImportCompanyExcel(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest("No file uploaded.");

            var imported = new List<CompanyDto>();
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
                            var dto = new CompanyDto
                            {
                                CompanyName = worksheet.Cell(row, 1).GetString()?.Trim(),
                                Address = worksheet.Cell(row, 2).GetString()?.Trim(),
                                CountryRegion = worksheet.Cell(row, 3).GetString()?.Trim(),
                                PrintingHeader = worksheet.Cell(row, 4).GetString()?.Trim(),
                                TelephoneNumber1 = worksheet.Cell(row, 5).GetString()?.Trim(),
                                IsActive = true
                            };
                            _companyRepository.AddCompanyMaster(dto);
                            imported.Add(dto);
                            successRecords.Add($"{dto.CompanyName}");
                        }
                        catch (Exception ex)
                        {
                            failedRows.Add(new { Row = row, Reason = "Exception: " + ex.Message });
                            continue;
                        }
                    }
                }
            }
            var saved = await _companyRepository.SaveAllAsync();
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