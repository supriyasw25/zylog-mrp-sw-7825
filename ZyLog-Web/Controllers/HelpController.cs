using Microsoft.AspNetCore.Mvc;
using Zylog_Domain.Interfaces;
using System.Threading.Tasks;
using Zylog_Domain.Repositories;
using Zylog_Domain.Dtos;
using Zylog_Domain;

namespace Zylog_Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class HelpController : ControllerBase
    {
        private readonly IHelp _helpRepository;
        public HelpController(IHelp helpRepository)
        {
            _helpRepository = helpRepository;
        }
        [HttpGet("GetEnumValues")]
        public async Task<IActionResult> GetEnumValues([FromQuery] string enumType)
        {
            var values = await _helpRepository.GetEnumByTypeAsync(enumType);
            return Ok(values);
        }
        [HttpGet("CompanyDropDown")]
        public async Task<IActionResult> CompanyDropDown(string? companyName)
        {
            var companyData = await _helpRepository.GetCompanyDropdown(companyName);
            return Ok(companyData);
        }
        [HttpGet("BranchDropDown")]
        public async Task<IActionResult> BranchDropDown( string? branchname, int? companyId)
        {
            var customerData = await _helpRepository.GetBranchDropdown(branchname, companyId);
            return Ok(customerData);
        }
        [HttpGet("MachineDropDown")]
        public async Task<IActionResult> MachineDropDown(string? machineName)
        {
            var machineData = await _helpRepository.GetMachineDropdown(machineName);
            return Ok(machineData);
        }
[HttpGet("LocationDropdown")]
public async Task<List<LocationDto>> LocationDropdown(string? Search)
{
    var locationDropdown = await _helpRepository.LocationDropdown(Search);
    return locationDropdown;
}
        [HttpGet("RoleDropdown")]
        public async Task<List<RoleDto>> RoleDropdown(string? Search)
        {
            var roleDropdown = await _helpRepository.RoleNamDropdown(Search);
            return roleDropdown;
        }

        [HttpGet("MenuNameList")]
        public async Task<List<MenuListDto>> MenuNameList(string? Search)
        {
            var menuList = await _helpRepository.MenuNameList(Search);
            return menuList;
        }
        [HttpGet("ShiftDropDown")]
        public async Task<IActionResult> ShiftDropDown(string? shiftname)
        {
            var shiftData = await _helpRepository.GetShiftDropdown(shiftname);
            return Ok(shiftData);
        }
        [HttpGet("ItemDropDown")]
        public async Task<IActionResult> ItemDropDown(string? itemNo)
        {
            var itemData = await _helpRepository.GetItemDropdown(itemNo);
            return Ok(itemData);
        }

        [HttpGet("WarehouseDropDown")]
        public async Task<IActionResult> WarehouseDropDown(string? warehouseName , int? branchId)
        {
            var itemData = await _helpRepository.GetWarehouseDropDown(warehouseName , branchId);
            return Ok(itemData);
        }

        [HttpGet("UserTypeDropDown")]
        public async Task<IActionResult> UserTypeDropDown(string? userType)
        {
            var userTypeData = await _helpRepository.GetUserTypeDropdown(userType);
            return Ok(userTypeData);
        }
    }
}