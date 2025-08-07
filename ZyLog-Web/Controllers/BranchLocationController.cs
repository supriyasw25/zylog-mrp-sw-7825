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
    public class BranchLocationController : ControllerBase
    {
        private readonly IBranchLocation _branchLocationRepository;
        private readonly IMapper _mapper;
        public BranchLocationController(IBranchLocation branchLocationRepository, IMapper mapper)
        {
            _branchLocationRepository = branchLocationRepository;
            _mapper = mapper;
        }
        [HttpGet("ShowBranchLocationMasterList")]
        public async Task<ActionResult> ShowBranchLocationMasterList([FromQuery] ParameterParams parameterParams)
        {
            var list = await _branchLocationRepository.GetBranchLocationMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                return Ok((List<BranchLocationDto>)list);
            }
            var pagedList = (PagedList<BranchLocationDto>)list;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddBranchLocationMaster")]
        public async Task<ActionResult> AddBranchLocationMaster(BranchLocationDto dto)
        { 
            _branchLocationRepository.AddBranchLocationMaster(dto);
            if (await _branchLocationRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "BranchLocation Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        }
        [HttpGet("ShowBranchLocationMasterDetails/{Id}")]
        public async Task<ActionResult> GetBranchLocationDetailsById(int Id)
        {
            return Ok(await _branchLocationRepository.GetBranchLocationMasterById(Id));
        }
        [HttpGet("GetBranchLocationByDetails/{Id}")]
        public async Task<ActionResult> GetBranchLocationByDetails(int Id)
        {
            return Ok(await _branchLocationRepository.GetBranchLocationById(Id));
        }
        [HttpPost("UpdateBranchLocationMasterDetails")]
        public async Task<ActionResult> UpdateBranchLocationDetails(BranchLocationDto dto)
        {
            var data = await _branchLocationRepository.GetBranchLocationMasterById(dto.BranchLocationId);
            _mapper.Map(dto, data);
            data.IsActive = true;
            _branchLocationRepository.UpdateBranchLocationMaster(data);
            if (await _branchLocationRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "BranchLocation Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }
        [HttpPost("DeleteBranchLocationMasterDetails/{Id}")]
        public async Task<ActionResult> DeleteBranchLocationDetails(int Id)
        {
            var data = await _branchLocationRepository.GetBranchLocationMasterById(Id);
            _branchLocationRepository.DeleteBranchLocationMaster(data);
            if (await _branchLocationRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "BranchLocation Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
    }
} 