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
    public class StandardNestingController : ControllerBase
    {
        private readonly IStandardNesting _standardNestingRepository;
        private readonly IMapper _mapper;
        public StandardNestingController(IStandardNesting standardNestingRepository, IMapper mapper)
        {
            _standardNestingRepository = standardNestingRepository;
            _mapper = mapper;
        }

        [HttpGet("ShowStandardNestingList")]
        public async Task<ActionResult> ShowStandardNestingList([FromQuery] ParameterParams parameterParams)
        {
            var result = await _standardNestingRepository.GetStandardNestingListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                var fileBytes = (byte[])result;
                var fileName = $"StandardNesting_{DateTime.Now:ddMMyyyy}.xlsx";
                return File(fileBytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", fileName);
            }
            var pagedList = (PagedList<StandardNestingDto>)result;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddStandardNesting")]
        public async Task<ActionResult> AddStandardNesting(StandardNestingDto standardNestingDto)
        {
            try
            {
                if (string.IsNullOrEmpty(standardNestingDto.FilePath))
                {
                    return BadRequest(new { Status = 400, Message = "No file data provided" });
                }

                string folderPath = Path.Combine(Directory.GetCurrentDirectory(), "Data", "attachments");
                if (!Directory.Exists(folderPath))
                {
                    Directory.CreateDirectory(folderPath);
                }
                string fileName = $"{DateTime.Now.Ticks}_{standardNestingDto.FileName}";
                string fileFullPath = Path.Combine(folderPath, fileName);
                string base64String = standardNestingDto.FilePath;
                string cleanBase64 = base64String.Substring(base64String.IndexOf(',') + 1);
                byte[] fileBytes = Convert.FromBase64String(cleanBase64);
                await System.IO.File.WriteAllBytesAsync(fileFullPath, fileBytes);
                standardNestingDto.FilePath = Path.Combine("Data", "attachments", fileName);
                _standardNestingRepository.AddStandardNesting(standardNestingDto);

                if (await _standardNestingRepository.SaveAllAsync())
                {
                    return Ok(new { Status = 200, Message = "Standard Nesting Added Successfully" });
                }

                return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Status = 500, Message = $"Internal Error: {ex.Message}" });
            }
        }
        [HttpGet("ShowStandardNestingDetails/{Id}")]
        public async Task<ActionResult> GetStandardNestingDetailsById(int Id)
        {
            return Ok(await _standardNestingRepository.GetStandardNestingById(Id));
        }
        [HttpGet("GetNestingById/{Id}")]
        public async Task<ActionResult> GetNestingById(int Id)
        {
            return Ok(await _standardNestingRepository.GetStandardNestingDtoById(Id));
        }
        [HttpPost("UpdateStandardNesting")]
        public async Task<ActionResult> UpdateStandardNesting(StandardNestingDto standardNestingDto)
        {
            var data = await _standardNestingRepository.GetStandardNestingById(standardNestingDto.NestingId);
            if (data == null)
            {
                return NotFound(new { Status = 404, Message = "Standard Nesting details not found" });
            }

            if (string.IsNullOrEmpty(standardNestingDto.FilePath))
            {
                return BadRequest(new { Status = 400, Message = "No file data provided" });
            }

            string folderPath = Path.Combine(Directory.GetCurrentDirectory(), "Data", "attachments");

            if (!Directory.Exists(folderPath))
            {
                Directory.CreateDirectory(folderPath);
            }

            string fileName = $"{DateTime.UtcNow.Ticks}_{standardNestingDto.FileName}";
            string fileFullPath = Path.Combine(folderPath, fileName);

            try
            {
                if (!string.IsNullOrEmpty(standardNestingDto.PathSrc))
                {
                     string base64String = standardNestingDto.FilePath;
                    string cleanBase64 = base64String.Contains(",") ? base64String.Substring(base64String.IndexOf(',') + 1) : base64String;

                    byte[] fileBytes = Convert.FromBase64String(cleanBase64);
                    await System.IO.File.WriteAllBytesAsync(fileFullPath, fileBytes);

                    standardNestingDto.FilePath = Path.Combine("Data", "attachments", fileName);
                }
                   

                    _mapper.Map(standardNestingDto, data);
                    data.IsActive = true;

                    _standardNestingRepository.UpdateStandardNesting(data);
                    if (await _standardNestingRepository.SaveAllAsync())
                    {
                        return Ok(new { Status = 200, Message = "Standard Nesting Updated Successfully" });
                    }

                    return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
                }
            catch (Exception ex)
            {
                return StatusCode(500, new { Status = 500, Message = "An error occurred while saving the file.", Error = ex.Message });
            }
        }

        [HttpPost("DeleteStandardNesting/{Id}")]
        public async Task<ActionResult> DeleteStandardNesting(int Id)
        {
            var data = await _standardNestingRepository.GetStandardNestingById(Id);
            _standardNestingRepository.DeleteStandardNesting(data);
            if (await _standardNestingRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Standard Nesting Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
    }
}