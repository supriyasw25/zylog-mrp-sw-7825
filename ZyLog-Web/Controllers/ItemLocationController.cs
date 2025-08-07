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
    public class ItemLocationController : ControllerBase
    {
        private readonly IItemLocation _itemLocationRepository;
        private readonly IMapper _mapper;
        public ItemLocationController(IItemLocation itemLocationRepository, IMapper mapper)
        {
            _itemLocationRepository = itemLocationRepository;
            _mapper = mapper;
        }

        [HttpGet("ShowItemLocationMasterList")]
        public async Task<ActionResult> ShowItemLocationMasterList([FromQuery] ParameterParams parameterParams)
        {
            var result = await _itemLocationRepository.GetItemLocationMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                var fileBytes = (byte[])result;
                var fileName = $"ItemLocation_{DateTime.Now:ddMMyyyy}.xlsx";
                return File(fileBytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", fileName);
            }
            var pagedList = (PagedList<ItemLocationDto>)result;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }

        [HttpPost("AddItemLocationMaster")]
        public async Task<ActionResult> AddItemLocationMaster(ItemLocationDto itemLocationDto)
        {
            _itemLocationRepository.AddItemLocationMaster(itemLocationDto);
            if (await _itemLocationRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Item Location Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        }

        [HttpGet("ShowItemLocationMasterDetails/{Id}")]
        public async Task<ActionResult> GetItemLocationDetailsById(int Id)
        {
            return Ok(await _itemLocationRepository.GetItemLocationMasterById(Id));
        }
        [HttpGet("GetItemLocationMasterDetails/{Id}")]
        public async Task<ActionResult> GetItemLocationMasterDetails(int Id)
        {
            return Ok(await _itemLocationRepository.GetItemLocationById(Id));
        }
        [HttpPost("UpdateItemLocationMasterDetails")]
        public async Task<ActionResult> UpdateItemLocationDetails(ItemLocationDto itemLocationDto)
        {
            var data = await _itemLocationRepository.GetItemLocationMasterById(itemLocationDto.ItemLocationID);
            _mapper.Map(itemLocationDto, data);
            data.IsActive = true;
            _itemLocationRepository.UpdateItemLocationMaster(data);
            if (await _itemLocationRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Item Location Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }

        [HttpPost("DeleteItemLocationMasterDetails/{Id}")]
        public async Task<ActionResult> DeleteItemLocationDetails(int Id)
        {
            var data = await _itemLocationRepository.GetItemLocationMasterById(Id);
            _itemLocationRepository.DeleteItemLocationMaster(data);
            if (await _itemLocationRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Item Location Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
    }
} 