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
    public class GateEntryEmptyVehiclePickupController : ControllerBase
    {
        private readonly IGateEntryEmptyVehiclePickup _gateEntryEmptyVehiclePickupRepository;
        private readonly IMapper _mapper;

        public GateEntryEmptyVehiclePickupController(IGateEntryEmptyVehiclePickup gateEntryEmptyVehiclePickupRepository, IMapper mapper)
        {
            _gateEntryEmptyVehiclePickupRepository = gateEntryEmptyVehiclePickupRepository;
            _mapper = mapper;
        }

        [HttpGet("ShowGateEntryEmptyVehiclePickupList")]
        public async Task<IActionResult> ShowGateEntryEmptyVehiclePickupList([FromQuery] ParameterParams parameterParams)
        {
            try
            {
                var result = await _gateEntryEmptyVehiclePickupRepository.GetGateEntryEmptyVehiclePickupListDetails(parameterParams);

                if (parameterParams.Isexceldownload && result is byte[] excelData)
                {
                    return File(excelData, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "GateEntryEmptyVehiclePickup.xlsx");
                }

                if (result is PagedList<GateEntryEmptyVehiclePickupDto> pagedResult)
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

        [HttpGet("ShowGateEntryEmptyVehiclePickupDetails/{id}")]
        public async Task<IActionResult> ShowGateEntryEmptyVehiclePickupDetails(int id)
        {
            try
            {
                var gateEntry = await _gateEntryEmptyVehiclePickupRepository.GetGateEntryEmptyVehiclePickupById(id);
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

        [HttpPost("AddGateEntryEmptyVehiclePickup")]
        public async Task<IActionResult> AddGateEntryEmptyVehiclePickup([FromBody] GateEntryEmptyVehiclePickupDto gateEntryDto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                // Check if gate pass number already exists
                var gatePassExists = await _gateEntryEmptyVehiclePickupRepository.GatePassNoExistsAsync(gateEntryDto.GatePassNo);
                if (gatePassExists)
                {
                    return BadRequest(new { message = "Gate pass number already exists." });
                }

                // gateEntryDto.CreatedAt = DateTime.UtcNow;
                // gateEntryDto.UpdatedAt = DateTime.UtcNow;

                _gateEntryEmptyVehiclePickupRepository.AddGateEntryEmptyVehiclePickup(gateEntryDto);

                if (await _gateEntryEmptyVehiclePickupRepository.SaveAllAsync())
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

        [HttpPost("UpdateGateEntryEmptyVehiclePickupDetails")]
        public async Task<IActionResult> UpdateGateEntryEmptyVehiclePickupDetails([FromBody] GateEntryEmptyVehiclePickupDto gateEntryDto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var existingGateEntry = await _gateEntryEmptyVehiclePickupRepository.GetGateEntryEmptyVehiclePickupMasterById(gateEntryDto.GateEntryEmptyVehiclePickupId);
                if (existingGateEntry == null)
                {
                    return NotFound(new { message = "Gate entry not found." });
                }

                // Update entity properties
                _mapper.Map(gateEntryDto, existingGateEntry);
                // existingGateEntry.UpdatedAt = DateTime.UtcNow;

                _gateEntryEmptyVehiclePickupRepository.UpdateGateEntryEmptyVehiclePickup(existingGateEntry);

                if (await _gateEntryEmptyVehiclePickupRepository.SaveAllAsync())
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

        [HttpPost("DeleteGateEntryEmptyVehiclePickupDetails/{id}")]
        public async Task<IActionResult> DeleteGateEntryEmptyVehiclePickupDetails(int id)
        {
            try
            {
                var gateEntry = await _gateEntryEmptyVehiclePickupRepository.GetGateEntryEmptyVehiclePickupMasterById(id);
                if (gateEntry == null)
                {
                    return NotFound(new { message = "Gate entry not found." });
                }

                _gateEntryEmptyVehiclePickupRepository.DeleteGateEntryEmptyVehiclePickup(gateEntry);

                if (await _gateEntryEmptyVehiclePickupRepository.SaveAllAsync())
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
