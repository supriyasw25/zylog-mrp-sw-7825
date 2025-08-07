using Zylog_Domain.Helpers;
using Zylog_Domain.Model.Masters;

namespace Zylog_Domain.Interfaces
{
    public interface IMenuRepository
    {
        void UpdateMenu(Menu Menu);
        Task<bool> SaveAllAsync();
        Task<Menu> GetMenuById(int Id);
        void AddNewMenu(Menu menu);
        Task<MenuListDto> GetMenuDetails(int menuId);
        //Task<PagedList<MenuListDto>> GetMenuList(ParameterParams parameterParams);
        public Task<List<MenuListDto>> GetMenuList(ParameterParams parameterParams);

        void DeleteMenu(Menu menu);
        Task<List<UserAccessMenuList>> GetUserMenuList(int UserId);
        Task<List<UserAccessMenuList>> GetSuperAdminMenuList(int UserId);

    }
}