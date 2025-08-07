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
    public class BOMController : ControllerBase
    {
        private readonly IBOM _bomRepository;
        private readonly IMapper _mapper;
        public BOMController(IBOM bomRepository, IMapper mapper)
        {
            _bomRepository = bomRepository;
            _mapper = mapper;
        }

        [HttpGet("ShowBOMMasterList")]
        public async Task<ActionResult> ShowBOMMasterList([FromQuery] ParameterParams parameterParams)
        {
            var result = await _bomRepository.GetBOMMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                return Ok((List<BOMDto>)result);
            }
            var pagedList = (PagedList<BOMDto>)result;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }

        [HttpPost("AddBOMMaster")]
        public async Task<ActionResult> AddBOMMaster(BOMDto bomDto)
        {
            _bomRepository.AddBOMMaster(bomDto);
            if (await _bomRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "BOM Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        }

        [HttpGet("ShowBOMMasterDetails/{Id}")]
        public async Task<ActionResult> GetBOMDetailsById(int Id)
        {
            return Ok(await _bomRepository.GetBOMMasterById(Id));
        }

        [HttpGet("GetBOMByDetails/{Id}")]
        public async Task<ActionResult> GetBOMByDetails(int Id)
        {
            return Ok(await _bomRepository.GetBOMById(Id));
        }

        [HttpPost("UpdateBOMMasterDetails")]
        public async Task<ActionResult> UpdateBOMDetails(BOMDto bomDto)
        {
            var data = await _bomRepository.GetBOMMasterById(bomDto.BomId);
            _mapper.Map(bomDto, data);
            data.IsActive = true;
            _bomRepository.UpdateBOMMaster(data);
            if (await _bomRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "BOM Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }

        [HttpPost("DeleteBOMMasterDetails/{Id}")]
        public async Task<ActionResult> DeleteBOMDetails(int Id)
        {
            var data = await _bomRepository.GetBOMMasterById(Id);
            _bomRepository.DeleteBOMMaster(data);
            if (await _bomRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "BOM Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
    }
} 