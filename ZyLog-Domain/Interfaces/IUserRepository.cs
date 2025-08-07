using Zylog_Domain.Dtos;
using Zylog_Domain.Entities;
using Zylog_Domain.Helpers;

namespace Zylog_Domain.Interfaces
{
    public interface IUserRepository
    {
        void UpdateUser(AppUser user);
        Task<bool> SaveAllAsync();
        Task<AppUser> GetUserById(int Id);
        Task<UserDto> GetUserDetails(int UserId);
        Task<PagedList<UserDto>> GetUserList(ParameterParams parameterParams);
        Task<List<UserRoleDto>> GetUserRoleId(int RoleId);
        
        Task<List<UserDto>> UserDropdown(string? Search);
        void DeleteUser(AppUser users);
    }
}