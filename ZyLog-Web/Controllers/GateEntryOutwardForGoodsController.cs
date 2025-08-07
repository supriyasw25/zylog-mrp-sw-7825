using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;
using Zylog_Domain.Dtos;
using Zylog_Domain.Extensions;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Model.Masters;

namespace ZyLog_Web.Controllers
{
    [EnableCors("MyPolicy")]
    [ApiController]
    [Route("api/[controller]")]
    public class GateEntryOutwardForGoodsController : ControllerBase
    {
        private readonly IGateEntryOutwardForGoods _gateEntryOutwardForGoodsRepository;
        private readonly IMapper _mapper;

        public GateEntryOutwardForGoodsController(IGateEntryOutwardForGoods gateEntryOutwardForGoodsRepository, IMapper mapper)
        {
            _gateEntryOutwardForGoodsRepository = gateEntryOutwardForGoodsRepository;
            _mapper = mapper;
        }

        [HttpGet("ShowGateEntryOutwardForGoodsList")]
        public async Task<IActionResult> ShowGateEntryOutwardForGoodsList([FromQuery] ParameterParams parameterParams)
        {
            try
            {
                var result = await _gateEntryOutwardForGoodsRepository.GetGateEntryOutwardForGoodsListDetails(parameterParams);

                if (parameterParams.Isexceldownload && result is byte[] excelData)
                {
                    return File(excelData, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "GateEntryOutwardForGoods.xlsx");
                }

                if (result is PagedList<GateEntryOutwardForGoodsDto> pagedResult)
                {
                    Response.AddPaginationHeader(pagedResult.CurrentPage, pagedResult.PageSize, pagedResult.TotalCount, pagedResult.TotalPages);
                    return Ok(new { items = pagedResult });
                }

                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while retrieving gate entry records.", error = ex.Message });
            }
        }

        [HttpGet("ShowGateEntryOutwardForGoodsDetails/{id}")]
        public async Task<IActionResult> ShowGateEntryOutwardForGoodsDetails(int id)
        {
            try
            {
                var gateEntry = await _gateEntryOutwardForGoodsRepository.GetGateEntryOutwardForGoodsById(id);
                if (gateEntry == null)
                {
                    return NotFound(new { message = "Gate entry not found." });
                }
                return Ok(gateEntry);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while retrieving gate entry details.", error = ex.Message });
            }
        }

        [HttpPost("AddGateEntryOutwardForGoods")]
        public async Task<IActionResult> AddGateEntryOutwardForGoods([FromBody] GateEntryOutwardForGoodsWithItemsDto gateEntryDto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                // Check if document number already exists
                var documentExists = await _gateEntryOutwardForGoodsRepository.DocumentNoExistsAsync(gateEntryDto.DocumentNo);
                if (documentExists)
                {
                    return BadRequest(new { message = "Document number already exists." });
                }

                gateEntryDto.CreatedAt = DateTime.UtcNow;
                gateEntryDto.UpdatedAt = DateTime.UtcNow;

                _gateEntryOutwardForGoodsRepository.AddGateEntryOutwardForGoods(gateEntryDto);

                if (await _gateEntryOutwardForGoodsRepository.SaveAllAsync())
                {
                    return Ok(new { message = "Gate entry added successfully.", Status = 200 });
                }

                return BadRequest(new { message = "Failed to add gate entry." });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while adding the gate entry.", error = ex.Message });
            }
        }

        [HttpPost("UpdateGateEntryOutwardForGoodsDetails")]
        public async Task<IActionResult> UpdateGateEntryOutwardForGoodsDetails([FromBody] GateEntryOutwardForGoodsWithItemsDto gateEntryDto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var existingGateEntry = await _gateEntryOutwardForGoodsRepository.GetGateEntryOutwardForGoodsMasterById(gateEntryDto.GateEntryOutwardForGoodsId);
                if (existingGateEntry == null)
                {
                    return NotFound(new { message = "Gate entry not found." });
                }

                // Update main entity properties
                _mapper.Map(gateEntryDto, existingGateEntry);
                // existingGateEntry.UpdatedAt = DateTime.UtcNow;

                // Update items (remove old ones and add new ones)
                existingGateEntry.Items.Clear();
                foreach (var itemDto in gateEntryDto.Items)
                {
                    var item = _mapper.Map<GateEntryOutwardForGoodsItem>(itemDto);
                    item.GateEntryOutwardForGoodsId = existingGateEntry.GateEntryOutwardForGoodsId;
                    existingGateEntry.Items.Add(item);
                }

                _gateEntryOutwardForGoodsRepository.UpdateGateEntryOutwardForGoods(existingGateEntry);

                if (await _gateEntryOutwardForGoodsRepository.SaveAllAsync())
                {
                    return Ok(new { message = "Gate entry updated successfully.", Status = 200 });
                }

                return BadRequest(new { message = "Failed to update gate entry." });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while updating the gate entry.", error = ex.Message });
            }
        }

        [HttpPost("DeleteGateEntryOutwardForGoodsDetails/{id}")]
        public async Task<IActionResult> DeleteGateEntryOutwardForGoodsDetails(int id)
        {
            try
            {
                var gateEntry = await _gateEntryOutwardForGoodsRepository.GetGateEntryOutwardForGoodsMasterById(id);
                if (gateEntry == null)
                {
                    return NotFound(new { message = "Gate entry not found." });
                }

                _gateEntryOutwardForGoodsRepository.DeleteGateEntryOutwardForGoods(gateEntry);

                if (await _gateEntryOutwardForGoodsRepository.SaveAllAsync())
                {
                    return Ok(new { message = "Gate entry deleted successfully.", Status = 200 });
                }

                return BadRequest(new { message = "Failed to delete gate entry." });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while deleting the gate entry.", error = ex.Message });
            }
        }
    }
}
