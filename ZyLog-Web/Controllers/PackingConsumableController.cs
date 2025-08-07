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
    public class PackingConsumableController : ControllerBase
    {
        private readonly IPackingConsumable _packingConsumableRepository;
        private readonly IMapper _mapper;
        public PackingConsumableController(IPackingConsumable packingConsumableRepository, IMapper mapper)
        {
            _packingConsumableRepository = packingConsumableRepository;
            _mapper = mapper;
        }

        //[HttpGet("PackingConsumableDropDown")]
        //public async Task<IActionResult> PackingConsumableDropDown(string? consumableName)
        //{
        //    var data = await _packingConsumableRepository.GetPackingConsumableDropdown(consumableName);
        //    return Ok(data);
        //}

        [HttpGet("ShowPackingConsumableMasterList")]
        public async Task<ActionResult> ShowPackingConsumableMasterList([FromQuery] ParameterParams parameterParams)
        {
            var list = await _packingConsumableRepository.GetPackingConsumableMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                return Ok((List<PackingConsumableDto>)list);
            }
            var pagedList = (PagedList<PackingConsumableDto>)list;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddPackingConsumableMaster")]
        public async Task<ActionResult> AddPackingConsumableMaster(PackingConsumableDto dto)
        {
            _packingConsumableRepository.AddPackingConsumableMaster(dto);
            if (await _packingConsumableRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "PackingConsumable Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        }

        [HttpGet("ShowPackingConsumableMasterDetails/{Id}")]
        public async Task<ActionResult> GetPackingConsumableDetailsById(int Id)
        {
            return Ok(await _packingConsumableRepository.GetPackingConsumableMasterById(Id));
        }
        [HttpPost("UpdatePackingConsumableMasterDetails")]
        public async Task<ActionResult> UpdatePackingConsumableDetails(PackingConsumableDto dto)
        {
            var data = await _packingConsumableRepository.GetPackingConsumableMasterById(dto.ConsumbleId);
            _mapper.Map(dto, data);
            data.IsActive = true;
            _packingConsumableRepository.UpdatePackingConsumableMaster(data);
            if (await _packingConsumableRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "PackingConsumable Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }
        [HttpPost("DeletePackingConsumableMasterDetails/{Id}")]
        public async Task<ActionResult> DeletePackingConsumableDetails(int Id)
        {
            var data = await _packingConsumableRepository.GetPackingConsumableMasterById(Id);
            _packingConsumableRepository.DeletePackingConsumableMaster(data);
            if (await _packingConsumableRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "PackingConsumable Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
    }
} 