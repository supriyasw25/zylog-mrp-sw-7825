using AutoMapper;
using AutoMapper.QueryableExtensions;
using Zylog_Domain.Data;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Model.Masters;
using Microsoft.EntityFrameworkCore;

namespace Zylog_Domain.Repositories
{
    public class MenuRepository: IMenuRepository
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;

        public MenuRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public void UpdateMenu(Menu mainMenu)
        {
            _context.Entry(mainMenu).State = EntityState.Modified;
        }

        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<Menu> GetMenuById(int Id)
        {
            var Menu = await _context.Menu
            .SingleOrDefaultAsync(x => x.MenuId == Id);
            return Menu;
        }

        public void AddNewMenu(Menu mainMenu)
        {
            _context.Entry(mainMenu).State = EntityState.Added;
        }

        public async Task<MenuListDto> GetMenuDetails(int MainMenuId)
        {
            var menuDetails = await (from m in _context.Menu
                                  where m.MenuId == MainMenuId
                                  select new MenuListDto
                                  {
                                      MenusId = m.MenuId,
                                      MenuName = m.MenuName,
                                      Sequence = m.Sequence ?? 0,
                                      Level = m.Level,
                                      ParentId = m.ParentId,
                                      Icon = m.Icon,
                                      IsActive = m.IsActive, 
                                      IsChild = m.IsChild ?? false ,
                                      Route = m.Route,
                                      IsImage = m.IsImage,
                                      IsRoute = m.IsRoute,
                                      IsIcon = m.IsIcon,
                                      ImageIcon = m.ImageIcon,
                                      Flag = m.Flag
                                  }).SingleOrDefaultAsync() ?? new MenuListDto();
            return menuDetails;
        }

        //public async Task<PagedList<MenuListDto>> GetMenuList(ParameterParams parameterParams)
        //{
        //    var menuData = (from m in _context.Menu
        //                    select new MenuListDto
        //                    {
        //                        MenusId = m.MenuId,
        //                        MenuName = m.MenuName,
        //                        Sequence = m.Sequence,
        //                        Icon = m.Icon,
        //                        Level = m.Level,
        //                        ParentId = m.ParentId,
        //                        IsActive = m.IsActive,
        //                        IsChild = m.IsChild,
        //                        Route = m.Route,
        //                        IsImage = m.IsImage,
        //                        IsRoute = m.IsRoute,
        //                        IsIcon = m.IsIcon,
        //                        Flag = m.Flag,
        //                    }).OrderBy(s => s.Sequence).AsQueryable();

        //    if (!string.IsNullOrEmpty(parameterParams.searchPagination))
        //    {
        //        menuData = menuData.Where(m => m.MenuName.ToLower().Contains(parameterParams.searchPagination.ToLower()));
        //    }

        //    return await PagedList<MenuListDto>.CreateAsync(menuData.ProjectTo<MenuListDto>(_mapper.ConfigurationProvider)
        //                          .AsNoTracking(), parameterParams.PageNumber, parameterParams.PageSize);
        //}
        public async Task<List<MenuListDto>> GetMenuList(ParameterParams parameterParams)
        {
            var menuData = (from m in _context.Menu
                            where m.ParentId != 0 
                            select new MenuListDto
                            {
                                MenusId = m.MenuId,
                                MenuName = m.MenuName,
                                Sequence = m.Sequence ?? 0,
                                Icon = m.Icon,
                                Level = m.Level,
                                ParentId = m.ParentId,
                                IsActive = m.IsActive,
                                IsChild = m.IsChild ?? false,
                                Route = m.Route,
                                IsImage = m.IsImage,
                                IsRoute = m.IsRoute,
                                IsIcon = m.IsIcon,
                                Flag = m.Flag,
                            }).OrderBy(s => s.Sequence).AsQueryable();

            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                menuData = menuData.Where(m => m.MenuName.ToLower().Contains(parameterParams.searchPagination.ToLower()));
            }

            return await menuData.ToListAsync();
        }


        public void DeleteMenu(Menu mainMenu)
        {
            mainMenu.IsActive = false;
            _context.Entry(mainMenu).State = EntityState.Modified;

        }

        public async Task<List<UserAccessMenuList>> GetSuperAdminMenuList(int UserId)
        {
            var menuData = await (from menu in _context.Menu
                                  where menu.Level == 1 && menu.IsActive
                                  group menu by menu.MenuId into grouped
                                  select new UserAccessMenuList
                                  {
                                      MenusId = grouped.Key,
                                      MenuName = grouped.First().MenuName,
                                      Icon = grouped.First().Icon,
                                      Sequence = grouped.First().Sequence ?? 0,
                                      IsActive = grouped.First().IsActive,
                                      Route = grouped.First().Route,
                                      Flag = grouped.First().Flag,
                                      ImageIcon = grouped.First().ImageIcon,
                                      IsIcon = grouped.First().IsIcon,
                                      IsImage = grouped.First().IsImage,
                                      IsRoute = grouped.First().IsRoute,
                                      IsChild = grouped.First().IsChild ?? false,
                                      SecondLevelMenuList = (from menu in _context.Menu
                                                             where menu.Level == 2 && menu.IsActive && menu.ParentId == grouped.Key
                                                             group menu by menu.MenuId into secondGrouped
                                                             select new SecondLevelMenuDto
                                                             {
                                                                 MenusId = secondGrouped.Key,
                                                                 MenuName = secondGrouped.First().MenuName,
                                                                 ParentId = secondGrouped.First().ParentId,
                                                                 Level = secondGrouped.First().Level,
                                                                 Icon = secondGrouped.First().Icon,
                                                                 Sequence = secondGrouped.First().Sequence ?? 0,
                                                                 IsActive = secondGrouped.First().IsActive,
                                                                 Route = secondGrouped.First().Route,
                                                                 Flag = secondGrouped.First().Flag,
                                                                 ImageIcon = secondGrouped.First().ImageIcon,
                                                                 IsIcon = secondGrouped.First().IsIcon,
                                                                 IsImage = secondGrouped.First().IsImage,
                                                                 IsRoute = secondGrouped.First().IsRoute,
                                                                 IsChild = secondGrouped.First().IsChild  ?? false
                                                             }).ToList()
                                  }).OrderBy(s => s.Sequence).ToListAsync();
            return menuData;
        }

        public async Task<List<UserAccessMenuList>> GetUserMenuList(int UserId)
        {
            var menuData = await (from menu in _context.Menu
                                  //join ra in _context.RoleMenuMapping on menu.MenuId equals ra.MenuId
                                 //join u in _context.UserRoles on ra.RoleId equals u.RoleId
                                  where menu.Level == 1 && menu.IsActive    
                                  group menu by menu.MenuId into grouped
                                  select new UserAccessMenuList
                                  {
                                      MenusId = grouped.Key,
                                      MenuName = grouped.First().MenuName,
                                      Icon = grouped.First().Icon,
                                      Sequence = grouped.First().Sequence ?? 0,
                                      IsActive = grouped.First().IsActive,
                                      Route = grouped.First().Route,
                                      Flag = grouped.First().Flag,
                                      ImageIcon = grouped.First().ImageIcon,
                                      IsIcon = grouped.First().IsIcon,
                                      IsImage = grouped.First().IsImage,
                                      IsRoute = grouped.First().IsRoute,
                                      IsChild = grouped.First().IsChild ?? false,
                                      SecondLevelMenuList = (from menu in _context.Menu
                                                             join ra in _context.RoleMenuMapping on menu.MenuId equals ra.MenuId
                                                             join u in _context.UserRoles on ra.RoleId equals u.RoleId
                                                             where menu.Level == 2 && menu.IsActive  && menu.ParentId == grouped.Key
                                                             group menu by menu.MenuId into secondGrouped
                                                             select new SecondLevelMenuDto
                                                             {
                                                                 MenusId = secondGrouped.Key,
                                                                 MenuName = secondGrouped.First().MenuName,
                                                                 ParentId = secondGrouped.First().ParentId,
                                                                 Level = secondGrouped.First().Level,
                                                                 Icon = secondGrouped.First().Icon,
                                                                 Sequence = secondGrouped.First().Sequence ?? 0,
                                                                 IsActive = secondGrouped.First().IsActive,
                                                                 Route = secondGrouped.First().Route,
                                                                 Flag = secondGrouped.First().Flag,
                                                                 ImageIcon = secondGrouped.First().ImageIcon,
                                                                 IsIcon = secondGrouped.First().IsIcon,
                                                                 IsImage = secondGrouped.First().IsImage,
                                                                 IsRoute = secondGrouped.First().IsRoute,
                                                                 IsChild = secondGrouped.First().IsChild ?? false
                                                             }).ToList()
                                  }).OrderBy(s => s.Sequence).ToListAsync();
            menuData = menuData.Where(s => s.IsChild== true ? s.SecondLevelMenuList.Count > 0 :true).ToList();
            return menuData;

        }
    }
}