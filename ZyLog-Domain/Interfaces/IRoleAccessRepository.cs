using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Model.Masters;

namespace Zylog_Domain.Interfaces
{
    public interface IRoleAccessRepository
    {
        Task<bool> SaveAllAsync();
        Task<RoleMenuMapping> GetRoleAccessById(int Id);
        void AddRoleAccess(RoleMenuMapping access);
        Task<List<RoleMenuMapping>> GetRoleAccessDetails(int Id);
        Task<List<RoleMenuMappingDto>> GetRoleAccessList(int RoleId);
        Task<List<RoleAccessListDto>> RoleAccessList(int RoleId);
        Task<List<RoleDto>> RoleNamDropdown(string Search);
        Task<List<MenuListDto>> MenuNameList(string Search);

    }
}