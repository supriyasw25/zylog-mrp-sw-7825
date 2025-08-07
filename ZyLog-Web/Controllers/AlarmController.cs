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
    public class AlarmController : ControllerBase
    {
        private readonly IAlarm _alarmRepository;
        private readonly IMapper _mapper;
        public AlarmController(IAlarm alarmRepository, IMapper mapper)
        {
            _alarmRepository = alarmRepository;
            _mapper = mapper;
        }  
        [HttpGet("ShowAlarmMasterList")]
        public async Task<ActionResult> ShowAlarmMasterList([FromQuery] ParameterParams parameterParams)
        {
            var alarmMasterList = await _alarmRepository.GetAlarmMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                return Ok((List<AlarmDto>)alarmMasterList);
            }
            var pagedList = (PagedList<AlarmDto>)alarmMasterList;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddAlarmMaster")]
        public async Task<ActionResult> AddAlarmMaster(AlarmDto alarmDto)
        {
            _alarmRepository.AddAlarmMaster(alarmDto);
            if (await _alarmRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Alarm Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        }

        [HttpGet("ShowAlarmMasterDetails/{Id}")]
        public async Task<ActionResult> GetAlarmDetailsById(int Id)
        {
            //return Ok(await _alarmRepository.GetAlarmMasterById(Id));
            return Ok(await _alarmRepository.GetAlarmById(Id));
        }
        [HttpPost("UpdateAlarmMasterDetails")]
        public async Task<ActionResult> UpdateAlarmDetails(AlarmDto alarmDto)
        {
            var data = await _alarmRepository.GetAlarmMasterById(alarmDto.AlarmId);
            _mapper.Map(alarmDto, data);
            data.IsActive = true;
            _alarmRepository.UpdateAlarmMaster(data);
            if (await _alarmRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Alarm Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }
        //[HttpPost("DeleteAlarmMasterDetails/{Id}")]
        //public async Task<ActionResult> DeleteAlarmDetails(int Id)
        //{
        //    var data = await _alarmRepository.GetAlarmMasterById(Id);
        //    if (data == null)
        //    {
        //        return NotFound(new { Status = 404, Message = "Alarm not found" });
        //    }
        //    _alarmRepository.DeleteAlarmMaster(data);
        //    if (await _alarmRepository.SaveAllAsync())
        //    {
        //        return Ok(new { Status = 200, Message = "Alarm Deleted Successfully" });
        //    }
        //    return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        //}

        [HttpPost("DeleteAlarmById/{id}")]
        public async Task<IActionResult> DeleteAlarmById(int id)
        {
            var result = await _alarmRepository.DeleteAlarmByIdAsync(id);

            if (!result)
                return NotFound(new { Status = 404, Message = "Alarm not found or already inactive" });

            return Ok(new { Status = 200, Message = "Alarm deleted (set inactive) successfully" });
        }

    }
} 