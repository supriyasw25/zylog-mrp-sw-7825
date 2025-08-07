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
    public class MoldController : ControllerBase
    {
        private readonly IMold _moldRepository;
        private readonly IMapper _mapper;
        public MoldController(IMold moldRepository, IMapper mapper)
        {
            _moldRepository = moldRepository;
            _mapper = mapper;
        }
        [HttpGet("ShowMoldMasterList")]
        public async Task<ActionResult> ShowMoldMasterList([FromQuery] ParameterParams parameterParams)
        {
            var list = await _moldRepository.GetMoldMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                return Ok((List<MoldDto>)list);
            }
            var pagedList = (PagedList<MoldDto>)list;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddMoldMaster")]
        public async Task<ActionResult> AddMoldMaster(MoldDto moldDto)
        {
            _moldRepository.AddMoldMaster(moldDto);
            if (await _moldRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Data Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        }
        [HttpGet("ShowMoldMasterDetails/{Id}")]
        public async Task<ActionResult> GetMoldDetailsById(int Id)
        {
            return Ok(await _moldRepository.GetMoldMasterById(Id));
        }
        [HttpGet("GetMoldByDetails/{Id}")]
        public async Task<ActionResult> GetMoldByDetails(int Id)
        {
            return Ok(await _moldRepository.GetMoldById(Id));
        }
        [HttpPost("UpdateMoldMasterDetails")]
        public async Task<ActionResult> UpdateMoldDetails(MoldDto moldDto)
        {
            var data = await _moldRepository.GetMoldMasterById(moldDto.MoldId);
            _mapper.Map(moldDto, data);
            data.IsActive = true;
            _moldRepository.UpdateMoldMaster(data);
            if (await _moldRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Data Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }
        [HttpPost("DeleteMoldMasterDetails/{Id}")]
        public async Task<ActionResult> DeleteMoldDetails(int Id)
        {
            var data = await _moldRepository.GetMoldMasterById(Id);
            _moldRepository.DeleteMoldMaster(data);
            if (await _moldRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Data Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
    }
} 