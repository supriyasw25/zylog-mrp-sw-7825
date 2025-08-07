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
    [ApiExplorerSettings(IgnoreApi = true)]
    public class FaultTypeController : ControllerBase
    {
        private readonly IFaultType _faultTypeRepository;
        private readonly IMapper _mapper;
        public FaultTypeController(IFaultType faultTypeRepository, IMapper mapper)
        {
            _faultTypeRepository = faultTypeRepository;
            _mapper = mapper;
        }
        [HttpGet("ShowFaultTypeMasterList")]
        public async Task<ActionResult> ShowFaultTypeMasterList([FromQuery] ParameterParams parameterParams)
        {
            var list = await _faultTypeRepository.GetFaultTypeMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                return Ok((List<FaultTypeDto>)list);
            }
            var pagedList = (PagedList<FaultTypeDto>)list;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddFaultTypeMaster")]
        public async Task<ActionResult> AddFaultTypeMaster(FaultTypeDto faultTypeDto)
        {
            if (await _faultTypeRepository.FaulTypeExistsAsync(faultTypeDto.FaultTypeName))
            {
                return BadRequest(new { Status = 409, Message = "already exists" });
            }

            _faultTypeRepository.AddFaultTypeMaster(faultTypeDto);
            if (await _faultTypeRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Data Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        }
        [HttpGet("ShowFaultTypeMasterDetails/{Id}")]
        public async Task<ActionResult> GetFaultTypeDetailsById(int Id)
        {
            return Ok(await _faultTypeRepository.GetFaultTypeMasterById(Id));
        }
        [HttpGet("GetFaultTypeByDetails/{Id}")]
        public async Task<ActionResult> GetFaultTypeByDetails(int Id)
        {
            return Ok(await _faultTypeRepository.GetFaultTypeById(Id));
        }
        [HttpPost("UpdateFaultTypeMasterDetails")]
        public async Task<ActionResult> UpdateFaultTypeDetails(FaultTypeDto faultTypeDto)
        {
            var data = await _faultTypeRepository.GetFaultTypeMasterById(faultTypeDto.FaultId);
            _mapper.Map(faultTypeDto, data);
            data.IsActive = true;
            _faultTypeRepository.UpdateFaultTypeMaster(data);
            if (await _faultTypeRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Data Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }
        [HttpPost("DeleteFaultTypeMasterDetails/{Id}")]
        public async Task<ActionResult> DeleteFaultTypeDetails(int Id)
        {
            var data = await _faultTypeRepository.GetFaultTypeMasterById(Id);
            _faultTypeRepository.DeleteFaultTypeMaster(data);
            if (await _faultTypeRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Data Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
    }
} 