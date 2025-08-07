using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Extensions;

namespace Zylog_Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ChecklistHeaderController : ControllerBase
    {
        private readonly IChecklistHeader _checklistHeaderRepository;
        private readonly IMapper _mapper;
        public ChecklistHeaderController(IChecklistHeader checklistHeaderRepository, IMapper mapper)
        {
            _checklistHeaderRepository = checklistHeaderRepository;
            _mapper = mapper;
        }
        [HttpGet("ShowChecklistHeaderList")]
        public async Task<ActionResult> ShowChecklistHeaderList([FromQuery] ParameterParams parameterParams)
        {
            var result = await _checklistHeaderRepository.GetChecklistHeaderListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                var fileBytes = (byte[])result;
                var fileName = $"ChecklistHeader_{DateTime.Now:ddMMyyyy}.xlsx";
                return File(fileBytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", fileName);
            }
            var pagedList = (PagedList<QualityChecklistHeaderDto>)result;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddChecklistHeader")]
        public async Task<ActionResult> AddChecklistHeader(QualityChecklistHeaderDto checklistHeaderDto)
        {
            _checklistHeaderRepository.AddChecklistHeader(checklistHeaderDto);
            if (await _checklistHeaderRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Checklist Header Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        }
        [HttpGet("ShowChecklistHeaderDetails/{Id}")]
        public async Task<ActionResult> GetChecklistHeaderDetailsById(int Id)
        {
            return Ok(await _checklistHeaderRepository.GetChecklistHeaderDtoById(Id));
        }
        [HttpPost("UpdateChecklistHeader")]
        public async Task<ActionResult> UpdateChecklistHeader(QualityChecklistHeaderDto checklistHeaderDto)
        {
            var data = await _checklistHeaderRepository.GetChecklistHeaderById(checklistHeaderDto.ChecklistHeaderId);
            _mapper.Map(checklistHeaderDto, data);
            data.IsActive = true;
            _checklistHeaderRepository.UpdateChecklistHeader(data);
            if (await _checklistHeaderRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Checklist Header Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }
        [HttpPost("DeleteChecklistHeader/{Id}")]
        public async Task<ActionResult> DeleteChecklistHeader(int Id)
        {
            var data = await _checklistHeaderRepository.GetChecklistHeaderById(Id);
            _checklistHeaderRepository.DeleteChecklistHeader(data);
            if (await _checklistHeaderRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Checklist Header Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
    }
} 