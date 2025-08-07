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
    public class PMChecklistHeaderController : ControllerBase
    {
        private readonly IPMChecklistHeader _pmChecklistHeaderRepository;
        private readonly IMapper _mapper;
        public PMChecklistHeaderController(IPMChecklistHeader pmChecklistHeaderRepository, IMapper mapper)
        {
            _pmChecklistHeaderRepository = pmChecklistHeaderRepository;
            _mapper = mapper;
        }
        [HttpGet("ShowPMChecklistHeaderList")]
        public async Task<ActionResult> ShowPMChecklistHeaderList([FromQuery] ParameterParams parameterParams)
        {
            var result = await _pmChecklistHeaderRepository.GetPMChecklistHeaderListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                var fileBytes = (byte[])result;
                var fileName = $"PMChecklistHeader_{DateTime.Now:ddMMyyyy}.xlsx";
                return File(fileBytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", fileName);
            }
            var pagedList = (PagedList<PMChecklistHeaderDto>)result;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddPMChecklistHeader")]
        public async Task<ActionResult> AddPMChecklistHeader(PMChecklistHeaderDto pmChecklistHeaderDto)
        {
            _pmChecklistHeaderRepository.AddPMChecklistHeader(pmChecklistHeaderDto);
            if (await _pmChecklistHeaderRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "PM Checklist Header Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        }
        [HttpGet("ShowPMChecklistHeaderDetails/{Id}")]
        public async Task<ActionResult> GetPMChecklistHeaderDetailsById(int Id)
        {
            return Ok(await _pmChecklistHeaderRepository.GetPMChecklistHeaderDtoById(Id));
        }
        [HttpPost("UpdatePMChecklistHeader")]
        public async Task<ActionResult> UpdatePMChecklistHeader(PMChecklistHeaderDto pmChecklistHeaderDto)
        {
            var data = await _pmChecklistHeaderRepository.GetPMChecklistHeaderById(pmChecklistHeaderDto.PMChecklistId);
            _mapper.Map(pmChecklistHeaderDto, data);
            data.IsActive = true;
            _pmChecklistHeaderRepository.UpdatePMChecklistHeader(data);
            if (await _pmChecklistHeaderRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "PM Checklist Header Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }
        [HttpPost("DeletePMChecklistHeader/{Id}")]
        public async Task<ActionResult> DeletePMChecklistHeader(int Id)
        {
            var data = await _pmChecklistHeaderRepository.GetPMChecklistHeaderById(Id);
            _pmChecklistHeaderRepository.DeletePMChecklistHeader(data);
            if (await _pmChecklistHeaderRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "PM Checklist Header Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
    }
} 