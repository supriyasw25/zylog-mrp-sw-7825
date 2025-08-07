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
    public class StageCycleTimeController : ControllerBase
    {
        private readonly IStageCycleTime _stageCycleTimeRepository;
        private readonly IMapper _mapper;
        public StageCycleTimeController(IStageCycleTime stageCycleTimeRepository, IMapper mapper)
        {
            _stageCycleTimeRepository = stageCycleTimeRepository;
            _mapper = mapper;
        }

        //[HttpGet("StageCycleTimeDropDown")]
        //public async Task<IActionResult> StageCycleTimeDropDown(string? stageName)
        //{
        //    var data = await _stageCycleTimeRepository.GetStageCycleTimeDropdown(stageName);
        //    return Ok(data);
        //}

        [HttpGet("ShowStageCycleTimeMasterList")]
        public async Task<ActionResult> ShowStageCycleTimeMasterList([FromQuery] ParameterParams parameterParams)
        {
            var list = await _stageCycleTimeRepository.GetStageCycleTimeMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                return Ok((List<StageCycleTimeDto>)list);
            }
            var pagedList = (PagedList<StageCycleTimeDto>)list;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddStageCycleTimeMaster")]
        public async Task<ActionResult> AddStageCycleTimeMaster(StageCycleTimeDto dto)
        {
            _stageCycleTimeRepository.AddStageCycleTimeMaster(dto);
            if (await _stageCycleTimeRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "StageCycleTime Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        }

        [HttpGet("ShowStageCycleTimeMasterDetails/{Id}")]
        public async Task<ActionResult> GetStageCycleTimeDetailsById(int Id)
        {
            return Ok(await _stageCycleTimeRepository.GetStageCycleTimeMasterById(Id));
        }
        [HttpPost("UpdateStageCycleTimeMasterDetails")]
        public async Task<ActionResult> UpdateStageCycleTimeDetails(StageCycleTimeDto dto)
        {
            var data = await _stageCycleTimeRepository.GetStageCycleTimeMasterById(dto.StageId);
            _mapper.Map(dto, data);
            data.IsActive = true;
            _stageCycleTimeRepository.UpdateStageCycleTimeMaster(data);
            if (await _stageCycleTimeRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "StageCycleTime Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }
        [HttpPost("DeleteStageCycleTimeMasterDetails/{Id}")]
        public async Task<ActionResult> DeleteStageCycleTimeDetails(int Id)
        {
            var data = await _stageCycleTimeRepository.GetStageCycleTimeMasterById(Id);
            _stageCycleTimeRepository.DeleteStageCycleTimeMaster(data);
            if (await _stageCycleTimeRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "StageCycleTime Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
    }
} 