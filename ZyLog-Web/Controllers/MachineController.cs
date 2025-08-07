using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using Zylog_Domain.Extensions;
using Zylog_Domain.Repositories;

namespace Zylog_Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MachineController : ControllerBase
    {
        private readonly IMachine _machineRepository;
        private readonly IMapper _mapper;
        public MachineController(IMachine machineRepository, IMapper mapper)
        {
            _machineRepository = machineRepository;
            _mapper = mapper;
        }
        [HttpGet("ShowMachineMasterList")]
        public async Task<ActionResult> ShowMachineMasterList([FromQuery] ParameterParams parameterParams)
        {
            var list = await _machineRepository.GetMachineMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                return Ok((List<MachineDto>)list);
            }
            var pagedList = (PagedList<MachineDto>)list;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddMachineMaster")]
        public async Task<ActionResult> AddMachineMaster(MachineDto machineDto)
        {
            if (await _machineRepository.MachineNameExistsAsync(machineDto.MachineName))
            {
                return BadRequest(new { Status = 409, Message = "Machine name already exists" });
            }
            _machineRepository.AddMachineMaster(machineDto);
            if (await _machineRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Machine Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        }
        [HttpGet("ShowMachineMasterDetails/{Id}")]
        public async Task<ActionResult> GetMachineDetailsById(int Id)
        {
            return Ok(await _machineRepository.GetMachineMasterById(Id));
        }
        [HttpGet("GetMachineByDetails/{Id}")]
        public async Task<ActionResult> GetMachineByDetails(int Id)
        {
            return Ok(await _machineRepository.GetMachineById(Id));
        }
        [HttpPost("UpdateMachineMasterDetails")]
        public async Task<ActionResult> UpdateMachineDetails(MachineDto machineDto)
        {
            var data = await _machineRepository.GetMachineMasterById(machineDto.MachineId);
            _mapper.Map(machineDto, data);
            data.IsActive = true;
            _machineRepository.UpdateMachineMaster(data);
            if (await _machineRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Machine Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }
        [HttpPost("DeleteMachineMasterDetails/{Id}")]
        public async Task<ActionResult> DeleteMachineDetails(int Id)
        {
            var data = await _machineRepository.GetMachineMasterById(Id);
            _machineRepository.DeleteMachineMaster(data);
            if (await _machineRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Machine Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
    }
} 