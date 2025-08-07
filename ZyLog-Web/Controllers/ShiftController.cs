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
    public class ShiftController : ControllerBase
    {
        private readonly IShift _shiftRepository;
        private readonly IMapper _mapper;
        public ShiftController(IShift shiftRepository, IMapper mapper)
        {
            _shiftRepository = shiftRepository;
            _mapper = mapper;
        }
        [HttpGet("ShowShiftMasterList")]
        public async Task<ActionResult> ShowShiftMasterList([FromQuery] ParameterParams parameterParams)
        {
            var list = await _shiftRepository.GetShiftMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                return Ok((List<ShiftDto>)list);
            }
            var pagedList = (PagedList<ShiftDto>)list;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddShiftMaster")]
        public async Task<ActionResult> AddShiftMaster(ShiftDto shiftDto)
        {
            _shiftRepository.AddShiftMaster(shiftDto);
            if (await _shiftRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Shift Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        } 
        [HttpGet("GetShiftByDetails/{Id}")]
        public async Task<ActionResult> GetShiftByDetails(int Id)
        {
            return Ok(await _shiftRepository.GetShiftById(Id));
        }
        [HttpPost("UpdateShiftMasterDetails")]
        public async Task<ActionResult> UpdateShiftDetails(ShiftDto shiftDto)
        {
            var data = await _shiftRepository.GetShiftMasterById(shiftDto.ShiftId);
            _mapper.Map(shiftDto, data);
            data.IsActive = true;
            _shiftRepository.UpdateShiftMaster(data);
            if (await _shiftRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Shift Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }
        [HttpPost("DeleteShiftMasterDetails/{Id}")]
        public async Task<ActionResult> DeleteShiftDetails(int Id)
        {
            var data = await _shiftRepository.GetShiftMasterById(Id);
            _shiftRepository.DeleteShiftMaster(data);
            if (await _shiftRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Shift Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
    }
} 