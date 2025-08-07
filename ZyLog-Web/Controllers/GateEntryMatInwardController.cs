using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;
using Zylog_Domain.Dtos;
using Zylog_Domain.Extensions;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Model.GateEntry;
using Zylog_Domain.Model.Masters;

namespace ZyLog_Web.Controllers
{
    [EnableCors("MyPolicy")]
    [ApiController]
    [Route("api/[controller]")]
    public class GateEntryMatInwardController : ControllerBase
    {
        private readonly IGateEntryMatInward _gateEntryMatInwardRepository;
        private readonly IMapper _mapper;

        public GateEntryMatInwardController(IGateEntryMatInward gateEntryMatInwardRepository, IMapper mapper)
        {
            _gateEntryMatInwardRepository = gateEntryMatInwardRepository;
            _mapper = mapper;
        }

        [HttpGet("ShowGateEntryMatInwardList")]
        public async Task<IActionResult> ShowGateEntryMatInwardList([FromQuery] ParameterParams parameterParams)
        {
            try
            {
                var result = await _gateEntryMatInwardRepository.GetGateEntryMatInwardListDetails(parameterParams);

                if (parameterParams.Isexceldownload && result is byte[] excelData)
                {
                    return File(excelData, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "GateEntryMatInward.xlsx");
                }

                if (result is PagedList<GateEntryMatInwardDto> pagedResult)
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

        [HttpGet("ShowGateEntryMatInwardDetails/{id}")]
        public async Task<IActionResult> ShowGateEntryMatInwardDetails(int id)
        {
            try
            {
                var gateEntry = await _gateEntryMatInwardRepository.GetGateEntryMatInwardById(id);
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

        [HttpPost("AddGateEntryMatInward")]
        public async Task<IActionResult> AddGateEntryMatInward([FromBody] GateEntryMatInwardWithItemsDto gateEntryDto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                // Check if document number already exists
                var documentExists = await _gateEntryMatInwardRepository.DocumentNoExistsAsync(gateEntryDto.DocumentNo);
                if (documentExists)
                {
                    return BadRequest(new { message = "Document number already exists." });
                }

                gateEntryDto.CreatedAt = DateTime.UtcNow;
                gateEntryDto.UpdatedAt = DateTime.UtcNow;

                _gateEntryMatInwardRepository.AddGateEntryMatInward(gateEntryDto);

                if (await _gateEntryMatInwardRepository.SaveAllAsync())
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

        [HttpPost("UpdateGateEntryMatInwardDetails")]
        public async Task<IActionResult> UpdateGateEntryMatInwardDetails([FromBody] GateEntryMatInwardWithItemsDto gateEntryDto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var existingGateEntry = await _gateEntryMatInwardRepository.GetGateEntryMatInwardMasterById(gateEntryDto.GateEntryMatInwardId);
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
                    var item = _mapper.Map<GateEntryMatInwardItem>(itemDto);
                    item.GateEntryMatInwardId = existingGateEntry.GateEntryMatInwardId;
                    existingGateEntry.Items.Add(item);
                }

                _gateEntryMatInwardRepository.UpdateGateEntryMatInward(existingGateEntry);

                if (await _gateEntryMatInwardRepository.SaveAllAsync())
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

        [HttpPost("DeleteGateEntryMatInwardDetails/{id}")]
        public async Task<IActionResult> DeleteGateEntryMatInwardDetails(int id)
        {
            try
            {
                var gateEntry = await _gateEntryMatInwardRepository.GetGateEntryMatInwardMasterById(id);
                if (gateEntry == null)
                {
                    return NotFound(new { message = "Gate entry not found." });
                }

                _gateEntryMatInwardRepository.DeleteGateEntryMatInward(gateEntry);

                if (await _gateEntryMatInwardRepository.SaveAllAsync())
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
