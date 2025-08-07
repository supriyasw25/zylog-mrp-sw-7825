using System.Threading.Tasks;
using System.Collections.Generic;
using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;

namespace Zylog_Domain.Interfaces
{
    public interface IHelp
    {
        Task<List<EnumMaster>> GetEnumByTypeAsync(string enumType);
        Task<List<CompanyDto>> GetCompanyDropdown(string? companyName);
        Task<List<BranchDto>> GetBranchDropdown(string? brachname, int? companyId);
        Task<List<MachineDto>> GetMachineDropdown( string? MachineName);
        Task<List<LocationDto>> LocationDropdown(string Search);
        Task<List<ShiftDto>> GetShiftDropdown( string? shiftname);
        Task<List<ItemDropdownDto>> GetItemDropdown( string? itemNo);
        Task<List<RoleDto>> RoleNamDropdown(string Search);
        Task<List<MenuListDto>> MenuNameList(string Search);
        Task<List<WarehouseDropdownDto>> GetWarehouseDropDown(string? warehouseName, int? branchId);
        Task<List<UserTypeDropdownDto>> GetUserTypeDropdown(string? userType);

    }
} 