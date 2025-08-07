using AutoMapper;
using Zylog_Domain.Data;
using Zylog_Domain.Dtos;
using Microsoft.EntityFrameworkCore;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Model.Masters;

namespace Zylog_Domain.Repositories
{
    public class HelpRepository : IHelp
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public HelpRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<List<EnumMaster>> GetEnumByTypeAsync(string enumType)
        {
            return await _context.Enum
                .Where(e => e.EnumType == enumType).OrderBy(e=>e.EnumValue)
                .ToListAsync();
        }
        public async Task<List<CompanyDto>> GetCompanyDropdown( string? companyname)
        {
            var query = _context.Company.Where(x => x.IsActive == true).AsQueryable();
            if (!string.IsNullOrEmpty(companyname))
            { 
                query = query.Where(x => x.CompanyName.ToLower().Contains(companyname.ToLower()));
            }
            var result = await query
                .Select(c => new CompanyDto
                {
                    CompanyId = c.CompanyId,
                    CompanyName = c.CompanyName
                })
                .Take(20)
                .ToListAsync();

            return result;
        }
        public async Task<List<BranchDto>> GetBranchDropdown( string? brachname, int? companyId)
        {
            var query = _context.Branch.Where(x => x.IsActive == true).AsQueryable();
            if (companyId.HasValue)
            {
                query = query.Where(x => x.CompanyId == companyId.Value);
            }

            if (!string.IsNullOrEmpty(brachname))
            {
                string searchTerm = brachname.ToLower();
                query = query.Where(x => x.BranchName.ToLower().Contains(searchTerm));
            }
            var result = await query
                .Select(c => new BranchDto
                {
                    BrId = c.BrId,
                    BranchName = c.BranchName
                })
                .Take(20)
                .ToListAsync();

            return result;
        }
        public async Task<List<MachineDto>> GetMachineDropdown(string? Machinename)
        {
            var query = _context.Machine.Where(x => x.IsActive == true).AsQueryable();
            if (!string.IsNullOrEmpty(Machinename))
            {
                string searchTerm = Machinename.ToLower();
                query = query.Where(x => x.MachineName.ToLower().Contains(searchTerm));
            }
            var result = await query
                .Select(c => new MachineDto
                {
                    MachineId = c.MachineId,
                    MachineName = c.MachineName
                })
                .Take(20)
                .ToListAsync();

            return result;
        }
        public async Task<List<ShiftDto>> GetShiftDropdown(string? shiftname)
        {
            var query = _context.Shift.Where(x => x.IsActive == true).AsQueryable();
            if (!string.IsNullOrEmpty(shiftname))
            {
                string searchTerm = shiftname.ToLower();
                query = query.Where(x => x.ShiftName.ToLower().Contains(searchTerm));
            }
            var result = await query
                .Select(c => new ShiftDto
                {
                    ShiftId = c.ShiftId,
                    ShiftName = c.ShiftName
                })
                .Take(20)
                .ToListAsync();

            return result;
        }
        public async Task<List<LocationDto>> LocationDropdown(string Search)
{
     var LocationName = await (from r in _context.Location
                            select new LocationDto
                            {
                                LocationId = r.LocationId,
                                LocationCode = r.LocationCode,
                                Name = r.Name,
                            }).OrderBy(s => s.LocationCode).ToListAsync();
     if (!string.IsNullOrEmpty(Search))
     {
         LocationName = LocationName.Where(s => s.Name.ToLower().Contains(Search.ToLower())).ToList();
     }
     return LocationName;
}
        public async Task<List<ItemDropdownDto>> GetItemDropdown(string? itemNo)
        {
            var query = _context.Item.Where(x => x.IsActive == true).AsQueryable();
            if (!string.IsNullOrEmpty(itemNo))
            {
                string searchTerm = itemNo.ToLower();
                query = query.Where(x => x.ItemNo.ToLower().Contains(searchTerm));
            }
            var result = await query
                .Select(c => new ItemDropdownDto
                {
                    ItemId = c.ItemId,
                    ItemNo = c.ItemNo
                })
                .Take(20)
                .ToListAsync();

            return result;
        }
        public async Task<List<RoleDto>> RoleNamDropdown(string Search)
        {
            var roleNames = await (from r in _context.Roles
                                   select new RoleDto
                                   {
                                       Id = r.Id,
                                       Name = r.Name,
                                       RoleId = r.Id
                                   }).OrderBy(s => s.Id).ToListAsync();
            if (!string.IsNullOrEmpty(Search))
            {
                roleNames = roleNames.Where(s => s.Name.ToLower().Contains(Search.ToLower())).ToList();
            }
            return roleNames;
        } 
        public async Task<List<MenuListDto>> MenuNameList(string Search)
        {
            var menuNames = await (from r in _context.Menu
                                   select new MenuListDto
                                   {
                                       MenusId = r.MenuId,
                                       MenuName = r.MenuName
                                   }).OrderBy(s => s.MenusId).ToListAsync();

            if (!string.IsNullOrEmpty(Search))
            {
                menuNames = menuNames.Where(s => s.MenuName.ToLower().Contains(Search.ToLower())).ToList();
            }
            return menuNames;
        }

        public async Task<List<WarehouseDropdownDto>> GetWarehouseDropDown(string? warehouseName , int? branchId)
        {
            var query = _context.Warehouse.Where(x => x.IsActive == true).AsQueryable();

            // Filter by BranchId if provided
            if (branchId.HasValue)
            {
                query = query.Where(x => x.Branch.BranchId == branchId.Value);
            }
            if (!string.IsNullOrEmpty(warehouseName))
            {
                string searchTerm = warehouseName.ToLower();
                query = query.Where(x => x.WarehouseName.ToLower().Contains(searchTerm));
            }
            var result = await query
                .Select(c => new WarehouseDropdownDto
                {
                    WarehouseId = c.WarehouseId,
                    //WarehouseCode = c.WarehouseCode,
                    WarehouseName = c.WarehouseName
                })
                .Take(20)
                .ToListAsync();

            return result;
        }
        public async Task<List<UserTypeDropdownDto>> GetUserTypeDropdown(string? userType)
        {
            var query = _context.UserType.Where(x => x.IsActive == true).AsQueryable();
            if (!string.IsNullOrEmpty(userType))
            {
                string searchTerm = userType.ToLower();
                query = query.Where(x => x.UserTypeName.ToLower().Contains(searchTerm));
            }
            var result = await query
                .Select(c => new UserTypeDropdownDto
                {
                    UserTypeId = c.UserTypeId,
                    UserTypeName = c.UserTypeName
                })
                .Take(20)
                .ToListAsync();

            return result;
        }

    }
} 