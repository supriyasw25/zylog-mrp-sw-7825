using Zylog_Domain.Data;
using Zylog_Domain.Dtos;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Model.Masters;
using Microsoft.EntityFrameworkCore;

namespace Zylog_Domain.Repositories
{
    public class RoleAccessRepository:IRoleAccessRepository
    {
        private readonly DataContext _context;

        public RoleAccessRepository(DataContext context)
        {
            _context = context;
        }

        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<RoleMenuMapping> GetRoleAccessById(int Id)
        {
            var roleAccess = await _context.RoleMenuMapping
            .SingleOrDefaultAsync(x => x.RoleMenuMappingId == Id);
            return roleAccess;
        }

        public void AddRoleAccess(RoleMenuMapping roleAccess)
        {
            _context.Entry(roleAccess).State = EntityState.Added;
        }

        public async Task<List<RoleMenuMapping>> GetRoleAccessDetails(int RoleId)
        {
            var RoleAccess =  await _context.RoleMenuMapping
            .Where(x => x.RoleId == RoleId).ToListAsync();
            return RoleAccess;       
        }

        public async Task<List<RoleMenuMappingDto>> GetRoleAccessList(int RoleId)
        {
            var roleAccessData = (from r in _context.RoleMenuMapping
                                  where r.RoleId == RoleId
                                 select new RoleMenuMappingDto
                                 {
                                     AccessMappingId = r.RoleMenuMappingId,
                                     RoleId = r.RoleId,
                                     MenusId = r.MenuId,  
                                     CompanyId = r.ComapanyId,
                                     brachId = r.BranchId,
                                     WarehouseId = r.WarehouseId
                                 }).OrderBy(s => s.MenusId).ToList();
                return roleAccessData;
        }

        public async Task<List<RoleAccessListDto>> RoleAccessList(int RoleId)
        {
            var roleAccessData = await (from ra in _context.RoleMenuMapping
                                        join r in _context.Roles
                                            on ra.RoleId equals r.Id
                                        join m in _context.Menu
                                            on ra.MenuId equals m.MenuId
                                        // If you want to add Org and Plant joins, ensure the FK and navigation fields are correct
                                        // join o in _context.Company on ra.OrgId equals o.CompanyId
                                        // join p in _context.Plant on ra.PlantId equals p.PlantId
                                        where ra.RoleId == RoleId
                                        select new RoleAccessListDto
                                        {
                                            RoleId = ra.RoleId,
                                            MenuId = ra.MenuId,
                                            RoleName = r.Name,
                                            MenuName = m.MenuName,
                                            // OrgName = o.OrgName,
                                            // PlantName = p.PlantName
                                        })
                                        .OrderBy(s => s.MenuId)
                                        .ToListAsync();

            return roleAccessData;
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
            if(!string.IsNullOrEmpty(Search))
            {
                roleNames=roleNames.Where(s => s.Name.ToLower().Contains(Search.ToLower())).ToList();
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
           
            if(!string.IsNullOrEmpty(Search))
            {
                menuNames=menuNames.Where(s => s.MenuName.ToLower().Contains(Search.ToLower())).ToList();
            }
            return menuNames;
        }

    }
}