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
    public class MarkingController : ControllerBase
    {
        private readonly IMarking _markingRepository;
        private readonly IMapper _mapper;
        public MarkingController(IMarking markingRepository, IMapper mapper)
        {
            _markingRepository = markingRepository;
            _mapper = mapper;
        }

        //[HttpGet("MarkingDropDown")]
        //public async Task<IActionResult> MarkingDropDown(string? markingName)
        //{
        //    var data = await _markingRepository.GetMarkingDropdown(markingName);
        //    return Ok(data);
        //}

        [HttpGet("ShowMarkingMasterList")]
        public async Task<ActionResult> ShowMarkingMasterList([FromQuery] ParameterParams parameterParams)
        {
            var list = await _markingRepository.GetMarkingMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                return Ok((List<MarkingDto>)list);
            }
            var pagedList = (PagedList<MarkingDto>)list;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddMarkingMaster")]
         
        public async Task<ActionResult> AddMarkingMaster(MarkingDto dto)
        {
            if (string.IsNullOrEmpty(dto.FilePath))
            {
                return BadRequest(new { Status = 400, Message = "No file data provided" });
            }  
            string folderPath = Path.Combine(Directory.GetCurrentDirectory(), "Data", "attachments");

            if (!Directory.Exists(folderPath))
            {
                Directory.CreateDirectory(folderPath);
            } 
            string fileName = $"{DateTime.Now.Ticks}_{dto.FileName}";
            string fileFullPath = Path.Combine(folderPath, fileName); 
            try
            {
                
                string base64String = dto.FilePath;
                string cleanBase64 = base64String.Substring(base64String.IndexOf(',') + 1);
                byte[] fileBytes = Convert.FromBase64String(cleanBase64);

              
                await System.IO.File.WriteAllBytesAsync(fileFullPath, fileBytes);
                 
                dto.FilePath = Path.Combine("Data", "attachments", fileName);

                _markingRepository.AddMarkingMaster(dto);
                if (await _markingRepository.SaveAllAsync())
                {
                    return Ok(new { Status = 200, Message = "Marking Added Successfully" });
                }

                return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Status = 500, Message = "Internal Server Error", Error = ex.Message });
            }
        }

        [HttpGet("ShowMarkingMasterDetails/{Id}")]
        public async Task<ActionResult> GetMarkingDetailsById(int Id)
        {
            var dto = await _markingRepository.GetMarkingById(Id);
            if (dto != null && !string.IsNullOrEmpty(dto.FilePath))
            {
                try
                {
                    string fileFullPath = Path.Combine(Directory.GetCurrentDirectory(), dto.FilePath);
                    if (System.IO.File.Exists(fileFullPath))
                    {
                        byte[] fileBytes = await System.IO.File.ReadAllBytesAsync(fileFullPath);
                        dto.FileBase64 = Convert.ToBase64String(fileBytes);
                    }
                }
                catch
                {
                    dto.FileBase64 = null;
                }
            }
            return Ok(dto);
        }
        [HttpPost("UpdateMarkingMasterDetails")] 
        public async Task<ActionResult> UpdateMarkingDetails(MarkingDto dto)
        {
            var data = await _markingRepository.GetMarkingMasterById(dto.MarkingId);
            if (data == null)
            {
                return NotFound(new { Status = 404, Message = "Marking not found" });
            }

            // Only update attachment if PathSrc is provided
            if (!string.IsNullOrEmpty(dto.PathSrc))
            {
                string folderPath = Path.Combine(Directory.GetCurrentDirectory(), "Data", "attachments");
                if (!Directory.Exists(folderPath))
                {
                    Directory.CreateDirectory(folderPath);
                }
                string fileName = $"{DateTime.UtcNow.Ticks}_{dto.FileName}";
                string fileFullPath = Path.Combine(folderPath, fileName);
                try
                {
                    string base64String = dto.PathSrc;
                    string cleanBase64 = base64String.Contains(",") ? base64String.Substring(base64String.IndexOf(',') + 1) : base64String;
                    byte[] fileBytes = Convert.FromBase64String(cleanBase64);
                    await System.IO.File.WriteAllBytesAsync(fileFullPath, fileBytes);
                    dto.FilePath = Path.Combine("Data", "attachments", fileName);
                }
                catch (FormatException)
                {
                    return BadRequest(new { Status = 400, Message = "Invalid base64 file format" });
                }
                catch (Exception ex)
                {
                    return StatusCode(500, new { Status = 500, Message = "Internal server error", Details = ex.Message });
                }
            }
            // Map other properties, keep previous FilePath if PathSrc is not provided
            _mapper.Map(dto, data);
            data.IsActive = true;
            _markingRepository.UpdateMarkingMaster(data);
            if (await _markingRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Marking updated successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed to update marking" });
        }

        [HttpPost("DeleteMarkingMasterDetails/{Id}")]
        public async Task<ActionResult> DeleteMarkingDetails(int Id)
        {
            var data = await _markingRepository.GetMarkingMasterById(Id);
            _markingRepository.DeleteMarkingMaster(data);
            if (await _markingRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Marking Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
    }
} 