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
    public class PalletController : ControllerBase
    {
        private readonly IPallet _palletRepository;
        private readonly IMapper _mapper;
        public PalletController(IPallet palletRepository, IMapper mapper)
        {
            _palletRepository = palletRepository;
            _mapper = mapper;
        }
        [HttpGet("ShowPalletMasterList")]
        public async Task<ActionResult> ShowPalletMasterList([FromQuery] ParameterParams parameterParams)
        {
            var list = await _palletRepository.GetPalletMasterListDetails(parameterParams);
            if (parameterParams.Isexceldownload)
            {
                return Ok((List<PalletDto>)list);
            }
            var pagedList = (PagedList<PalletDto>)list;
            Response.AddPaginationHeader(pagedList.CurrentPage, pagedList.PageSize,
                                         pagedList.TotalCount, pagedList.TotalPages);
            return Ok(pagedList);
        }
        [HttpPost("AddPalletMaster")]
        public async Task<ActionResult> AddPalletMaster(PalletDto palletDto)
        {
            _palletRepository.AddPalletMaster(palletDto);
            if (await _palletRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Pallet Added Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Add Data" });
        } 
        [HttpGet("GetPalletByDetails/{Id}")]
        public async Task<ActionResult> GetPalletByDetails(int Id)
        {
            return Ok(await _palletRepository.GetPalletById(Id));
        }
        [HttpPost("UpdatePalletMasterDetails")]
        public async Task<ActionResult> UpdatePalletDetails(PalletDto palletDto)
        {
            var data = await _palletRepository.GetPalletMasterById(palletDto.PalletId);
            _mapper.Map(palletDto, data);
            data.IsActive = true;
            _palletRepository.UpdatePalletMaster(data);
            if (await _palletRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Pallet Updated Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Update Data" });
        }
        [HttpPost("DeletePalletMasterDetails/{Id}")]
        public async Task<ActionResult> DeletePalletDetails(int Id)
        {
            var data = await _palletRepository.GetPalletMasterById(Id);
            _palletRepository.DeletePalletMaster(data);
            if (await _palletRepository.SaveAllAsync())
            {
                return Ok(new { Status = 200, Message = "Pallet Deleted Successfully" });
            }
            return BadRequest(new { Status = 400, Message = "Failed To Delete Data" });
        }
    }
} 