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
    public class DispatchLocationController : ControllerBase
    {
        private readonly IDispatchLocation _dispatchLocationRepository;
        private readonly IMapper _mapper;
        public DispatchLocationController(IDispatchLocation dispatchLocationRepository, IMapper mapper)
        {
            _dispatchLocationRepository = dispatchLocationRepository;
            _mapper = mapper;
        }  
        [HttpGet("ShowDispatchLocationMasterList")]
        public async Task<ActionResult> ShowDispatchLocationMasterList([FromQuery] ParameterParams parameterParams)
        {
            var masterList = await _dispatchLocationRepository.GetDispatchLocationMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                return Ok((List<DispatchLocationDto>)masterList);
            }
            var pagedList = (PagedList<DispatchLocationDto>)masterList;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddDispatchLocationMaster")]
        public async Task<ActionResult> AddDispatchLocationMaster(DispatchLocationDto dispatchLocationDto)
        {
            _dispatchLocationRepository.AddDispatchLocationMaster(dispatchLocationDto);
            if (await _dispatchLocationRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Dispatch Location Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        }

        [HttpGet("ShowDispatchLocationMasterDetails/{Id}")]
        public async Task<ActionResult> GetDispatchLocationDetailsById(int Id)
        {
            return Ok(await _dispatchLocationRepository.GetDispatchLocationMasterById(Id));
        }
        [HttpPost("UpdateDispatchLocationMasterDetails")]
        public async Task<ActionResult> UpdateDispatchLocationDetails(DispatchLocationDto dispatchLocationDto)
        {
            var data = await _dispatchLocationRepository.GetDispatchLocationMasterById(dispatchLocationDto.DispatchLocationId);
            _mapper.Map(dispatchLocationDto, data);
            data.IsActive = true;
            _dispatchLocationRepository.UpdateDispatchLocationMaster(data);
            if (await _dispatchLocationRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Dispatch Location Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }
        [HttpPost("DeleteDispatchLocationMasterDetails/{Id}")]
        public async Task<ActionResult> DeleteDispatchLocationDetails(int Id)
        {
            var data = await _dispatchLocationRepository.GetDispatchLocationMasterById(Id);
            _dispatchLocationRepository.DeleteDispatchLocationMaster(data);
            if (await _dispatchLocationRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Dispatch Location Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
    }
} 