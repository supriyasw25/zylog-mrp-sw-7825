using AutoMapper;
using Microsoft.EntityFrameworkCore;
using Zylog_Domain.Data;
using Zylog_Domain.Dtos;
using Zylog_Domain.Entities;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;

namespace Zylog_Domain.Repositories
{
    public class UserRepository : IUserRepository
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;

        public UserRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public void UpdateUser(AppUser user)
        {
            _context.Entry(user).State = EntityState.Modified;
        }

        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<AppUser> GetUserById(int Id)
        {
            var User = await _context.Users
            .SingleOrDefaultAsync(x => x.Id == Id);
            return User;
        }

        public async Task<UserDto> GetUserDetails(int UserId)
        {
            var userData = await (from u in _context.Users
                                  join ut in _context.UserType on u.UsertypeId equals ut.UserTypeId
                                  join c in _context.Company on u.CompanyId equals c.CompanyId
                                  where u.Id == UserId
                                  select new UserDto
                                  {
                                      Id = u.Id,
                                      UserName = u.UserName,
                                      phonenumber = u.PhoneNumber,
                                      email = u.Email,
                                      Location = u.Location,
                                      FirstName = u.FirstName,
                                      MiddelName = u.MiddleName,
                                      LastName = u.LastName,
                                IsActive = u.IsActive,
                                      ProfilePicture = u.ProfilePicture,
                                      Gender = u.Gender,
                                      CompanyName = c.CompanyName,
                                      CompanyId = u.CompanyId ?? 0,
                                      Usertype = ut.UserTypeName,
                                      Designation = u.Designation,
                                      Department = u.Department,
                                      UsertypeId = u.UsertypeId ?? 0,
                                      BranchIds = _context.UserBranchMappings.Where(b => b.UserId == u.Id).Select(b => b.BranchId ?? 0).ToList(),
                                      WarehouseIds = _context.UserWarehouseMappings.Where(w => w.UserId == u.Id).Select(w => w.WarehouseId ?? 0).ToList(),
                                      RoleIds = _context.UserRoles.Where(r => r.UserId == u.Id).Select(r => r.RoleId).ToList(),
                                  }).FirstOrDefaultAsync();

            if (userData != null)
            {
                userData.BranchNames = _context.Branch.Where(b => userData.BranchIds.Contains(b.BrId)).Select(b => b.BranchName).ToList();
                userData.WarehouseNames = _context.Warehouse.Where(w => userData.WarehouseIds.Contains(w.WarehouseId)).Select(w => w.WarehouseName).ToList();
                userData.CompanyName = userData.CompanyName; // Already set above
                userData.email = userData.email; // Already set above
                userData.Usertype = userData.Usertype; // Already set above
            }
            return userData;
        }


        public async Task<List<UserRoleDto>> GetUserRoleId(int RoleId)
        {
            var userData = await (from u in _context.UserRoles
                                  where u.RoleId == RoleId
                                  select new UserRoleDto
                                  {
                                      UserId = u.UserId,
                                      RoleId = u.RoleId
                                  }).ToListAsync();
            return userData;
        }

        public async Task<PagedList<UserDto>> GetUserList(ParameterParams parameterParams)
        {
            var query = from u in _context.Users
                        join ut in _context.UserType on u.UsertypeId equals ut.UserTypeId into userTypes
                        from ut in userTypes.DefaultIfEmpty()
                        join c in _context.Company on u.CompanyId equals c.CompanyId into companies
                        from c in companies.DefaultIfEmpty()
                        select new { u, ut, c };

            // Apply search filter if searchPagination is provided
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x =>
                    (x.u.UserName != null && x.u.UserName.ToLower().Contains(search)) ||
                    (x.u.FirstName != null && x.u.FirstName.ToLower().Contains(search)) ||
                    (x.u.LastName != null && x.u.LastName.ToLower().Contains(search)) ||
                    (x.c.CompanyName != null && x.c.CompanyName.ToLower().Contains(search)) ||
                    (x.u.PhoneNumber != null && x.u.PhoneNumber.ToLower().Contains(search)) ||
                    (x.u.Department != null && x.u.Department.ToLower().Contains(search)) ||
                    (x.u.Designation != null && x.u.Designation.ToLower().Contains(search))
                );
            }

            var mainUser = query.Select(x => new UserDto
            {
                Id = x.u.Id,
                FirstName = x.u.FirstName,
                MiddelName = x.u.MiddleName,
                LastName = x.u.LastName,
                email = x.u.Email,
                phonenumber = x.u.PhoneNumber,
                Location = x.u.Location,
                ProfilePicture = x.u.ProfilePicture,
                IsActive = x.u.IsActive,
                Gender = x.u.Gender,
                Designation = x.u.Designation,
                Department = x.u.Department,
                UsertypeId = x.u.UsertypeId ?? 0,
                Usertype = x.ut.UserTypeName,
                CompanyName = x.c.CompanyName,
                BranchIds = _context.UserBranchMappings.Where(b => b.UserId == x.u.Id).Select(b => b.BranchId ?? 0).ToList(),
                WarehouseIds = _context.UserWarehouseMappings.Where(w => w.UserId == x.u.Id).Select(w => w.WarehouseId ?? 0).ToList(),
            }).AsQueryable();

            var pagedList = await PagedList<UserDto>.CreateAsync(
                mainUser.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);

            // Populate BranchNames and WarehouseNames for each user
            foreach (var user in pagedList)
            {
                user.BranchNames = _context.Branch.Where(b => user.BranchIds.Contains(b.BrId)).Select(b => b.BranchName).ToList();
                user.WarehouseNames = _context.Warehouse.Where(w => user.WarehouseIds.Contains(w.WarehouseId)).Select(w => w.WarehouseName).ToList();
            }
            return pagedList;
        }



        public async Task<List<UserDto>> UserDropdown(string? Search)
        {
            var userData = await (from u in _context.Users
                                  select new UserDto
                                  {
                                      Id = u.Id,
                                      UserName = u.FirstName + " " + u.MiddleName + " " + u.LastName,

                                      //PromoCode=u.PromoCode
                                  }).ToListAsync();
            if (!string.IsNullOrEmpty(Search))
            {
                userData = userData.Where(m => m.UserName.ToLower() == Search.ToLower()).ToList();
            }
            return userData;
        }
        public void DeleteUser(AppUser users)
        {
            //sparePart.IsActive = false;
            _context.Entry(users).State = EntityState.Deleted;
        }
    }
}