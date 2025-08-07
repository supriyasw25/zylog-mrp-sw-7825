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
    public class ReasonController : ControllerBase
    {
        private readonly IReason _reasonRepository;
        private readonly IMapper _mapper;
        public ReasonController(IReason reasonRepository, IMapper mapper)
        {
            _reasonRepository = reasonRepository;
            _mapper = mapper;
        }
        [HttpGet("ShowReasonMasterList")]
        public async Task<ActionResult> ShowReasonMasterList([FromQuery] ParameterParams parameterParams)
        {
            var list = await _reasonRepository.GetReasonMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                return Ok((List<ReasonDto>)list);
            }
            var pagedList = (PagedList<ReasonDto>)list;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddReasonMaster")]
        public async Task<ActionResult> AddReasonMaster(ReasonDto reasonDto)
        {
            _reasonRepository.AddReasonMaster(reasonDto);
            if (await _reasonRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Reason Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        } 
        [HttpGet("GetReasonByDetails/{Id}")]
        public async Task<ActionResult> GetReasonByDetails(int Id)
        {
            return Ok(await _reasonRepository.GetReasonById(Id));
        }
        [HttpPost("UpdateReasonMasterDetails")]
        public async Task<ActionResult> UpdateReasonDetails(ReasonDto reasonDto)
        {
            var data = await _reasonRepository.GetReasonMasterById(reasonDto.ReasonId);
            _mapper.Map(reasonDto, data);
            data.IsActive = true;
            _reasonRepository.UpdateReasonMaster(data);
            if (await _reasonRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Reason Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }
        [HttpPost("DeleteReasonMasterDetails/{Id}")]
        public async Task<ActionResult> DeleteReasonDetails(int Id)
        {
            var data = await _reasonRepository.GetReasonMasterById(Id);
            _reasonRepository.DeleteReasonMaster(data);
            if (await _reasonRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Reason Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
    }
} 