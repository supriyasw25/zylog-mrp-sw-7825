using AutoMapper;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Newtonsoft.Json;
using Zylog_Domain.Data;
using Zylog_Domain.Dtos;
using Zylog_Domain.Entities;
using Zylog_Domain.Extensions;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;

namespace Zylog_Web.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class UserController : ControllerBase
    {
        private readonly IUserRepository _userRepository;
        private readonly IMapper _mapper;
        private readonly UserManager<AppUser> _userManager;
        private readonly SignInManager<AppUser> _signInManager;
        private readonly DataContext _context;


        public UserController(IUserRepository UserRepository, IMapper mapper, UserManager<AppUser> userManager,
        SignInManager<AppUser> signInManager, DataContext context)
        {
            _userRepository = UserRepository;
            _mapper = mapper;
            _userManager = userManager;
            _signInManager = signInManager;
            _context = context;
        }
        [HttpGet("ShowUserList")]
        public async Task<List<UserDto>> ShowUserList([FromQuery] ParameterParams parameterParams)
        {
            var UserList = await _userRepository.GetUserList(parameterParams);
            Response.AddPaginationHeader(UserList.CurrentPage, UserList.PageSize,
                    UserList.TotalCount, UserList.TotalPages);
            return UserList;
        }
        [HttpPost("AddUser")]
        public async Task<object> AddUser(AddUserDto user)
        {
            try
            {
                var usermodel = new AppUser
                {
                    UserName = user.UserName,
                    Email = user.email,
                    FirstName = user.FirstName,
                    LastName = user.LastName,
                    MiddleName = user.MiddelName,
                    ProfilePicture = user.ProfilePicture,
                    Gender = user.Gender,
                    Designation = user.Designation,
                    Department = user.Department,
                    Location = user.Location,
                    PhoneNumber = user.phonenumber,
                    CompanyId = user.CompanyId,
                    UsertypeId = user.UsertypeId,
                    IsActive = true,
                };

                var resultdata = await _userManager.CreateAsync(usermodel, user.Password);

                if (!resultdata.Succeeded)
                {
                    return BadRequest(new
                    {
                        status = 400,
                        ErrorMessage = "User already exists or password is invalid"
                    });
                }

                // Add role mapping
                if (user.RoleIds != null && user.RoleIds.Count > 0)
                {
                    foreach (var roleId in user.RoleIds)
                    {
                        var userRole = new AppUserRole
                        {
                            UserId = usermodel.Id,
                            RoleId = roleId
                        };
                        _context.UserRoles.Add(userRole);
                    }
                }

                // Add branch mappings
                if (user.BranchIds != null && user.BranchIds.Count > 0)
                {
                    foreach (var branchId in user.BranchIds)
                    {
                        _context.UserBranchMappings.Add(new Zylog_Domain.Model.Masters.UserBranchMapping
                        {
                            UserId = usermodel.Id,
                            BranchId = branchId,
                            IsActive = true
                        });
                    }
                }
                // Add warehouse mappings
                if (user.WarehouseIds != null && user.WarehouseIds.Count > 0)
                {
                    foreach (var warehouseId in user.WarehouseIds)
                    {
                        _context.UserWarehouseMappings.Add(new Zylog_Domain.Model.Masters.UserWarehouseMapping
                        {
                            UserId = usermodel.Id,
                            WarehouseId = warehouseId,
                            IsActive = true
                        });
                    }
                }
                await _context.SaveChangesAsync();

                return Ok(new
                {
                    status = 200,
                    message = "User Added successfully"
                });
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        //[HttpPost("AddUser")]
        //public async Task<IActionResult> AddUser(AddUserDto user)
        //{
        //    try
        //    {
        //        var usermodel = new AppUser
        //        {
        //            UserName = user.UserName,
        //            Email = user.email,
        //            FirstName = user.FirstName,
        //            LastName = user.LastName,
        //            MiddleName = user.MiddelName,
        //            ProfilePicture = user.ProfilePicture,
        //            Gender = user.Gender,
        //            Designation = user.Designation,
        //            Department = user.Department,
        //            Location = user.Location,
        //            PhoneNumber = user.phonenumber,
        //            CompanyId = user.CompanyId,
        //            UsertypeId = user.UsertypeId,
        //        };

        //        // Create user using Identity
        //        var resultdata = await _userManager.CreateAsync(usermodel, user.Password);

        //        if (!resultdata.Succeeded)
        //        {
        //            var errorMessages = resultdata.Errors.Select(e => e.Description).ToList();
        //            return BadRequest(new
        //            {
        //                status = 400,
        //                message = "User creation failed",
        //                errors = errorMessages
        //            });
        //        }

        //        // Add role mappings
        //        if (user.RoleIds != null && user.RoleIds.Count > 0)
        //        {
        //            foreach (var roleId in user.RoleIds)
        //            {
        //                var userRole = new AppUserRole
        //                {
        //                    UserId = usermodel.Id,
        //                    RoleId = roleId
        //                };
        //                _context.UserRoles.Add(userRole);
        //            }
        //        }

        //        // Add branch mappings
        //        if (user.BranchIds != null && user.BranchIds.Count > 0)
        //        {
        //            foreach (var branchId in user.BranchIds)
        //            {
        //                _context.UserBranchMappings.Add(new Zylog_Domain.Model.Masters.UserBranchMapping
        //                {
        //                    UserId = usermodel.Id,
        //                    BranchId = branchId,
        //                    IsActive = true
        //                });
        //            }
        //        }

        //        // Add warehouse mappings
        //        if (user.WarehouseIds != null && user.WarehouseIds.Count > 0)
        //        {
        //            foreach (var warehouseId in user.WarehouseIds)
        //            {
        //                _context.UserWarehouseMappings.Add(new Zylog_Domain.Model.Masters.UserWarehouseMapping
        //                {
        //                    UserId = usermodel.Id,
        //                    WarehouseId = warehouseId,
        //                    IsActive = true
        //                });
        //            }
        //        }

        //        await _context.SaveChangesAsync();

        //        return Ok(new
        //        {
        //            status = 200,
        //            message = "User added successfully"
        //        });
        //    }
        //    catch (Exception ex)
        //    {
        //        return StatusCode(500, new
        //        {
        //            status = 500,
        //            message = "An error occurred while adding the user",
        //            error = ex.Message
        //        });
        //    }
        //}

        [HttpGet("GetUserDetails")]
        public async Task<UserDto> GetUserDetails(int UserId)
        {
            var User = await _userRepository.GetUserDetails(UserId);
            return User;
        }

        [HttpPost("UpdateUser")]
        public async Task<IActionResult> UpdateUser(AddUserDto User)
        {
            try
            {
                var existing = await _userRepository.GetUserById(User.Id);

                if (existing == null)
                {
                    return NotFound("User not found");
                }
                var updateUser = _mapper.Map(User, existing);
                updateUser.PhoneNumber = User.phonenumber;
                _userRepository.UpdateUser(updateUser);
                 
                var existingBranchMappings = _context.UserBranchMappings.Where(x => x.UserId == User.Id);
                _context.UserBranchMappings.RemoveRange(existingBranchMappings);
               
                if (User.BranchIds != null && User.BranchIds.Count > 0)
                {
                    foreach (var branchId in User.BranchIds)
                    {
                        _context.UserBranchMappings.Add(new Zylog_Domain.Model.Masters.UserBranchMapping
                        {
                            UserId = User.Id,
                            BranchId = branchId,
                            IsActive = true
                        });
                    }
                }
                // Remove existing warehouse mappings
                var existingWarehouseMappings = _context.UserWarehouseMappings.Where(x => x.UserId == User.Id);
                _context.UserWarehouseMappings.RemoveRange(existingWarehouseMappings);
                // Add new warehouse mappings
                if (User.WarehouseIds != null && User.WarehouseIds.Count > 0)
                {
                    foreach (var warehouseId in User.WarehouseIds)
                    {
                        _context.UserWarehouseMappings.Add(new Zylog_Domain.Model.Masters.UserWarehouseMapping
                        {
                            UserId = User.Id,
                            WarehouseId = warehouseId,
                            IsActive = true
                        });
                    }
                }

                // Remove existing user roles
                var existingUserRoles = _context.UserRoles.Where(x => x.UserId == User.Id);
                _context.UserRoles.RemoveRange(existingUserRoles);
                // Add new user roles (multiple)
                if (User.RoleIds != null && User.RoleIds.Count > 0)
                {
                    foreach (var roleId in User.RoleIds)
                    {
                        var userRole = new AppUserRole
                        {
                            UserId = User.Id,
                            RoleId = roleId
                        };
                        _context.UserRoles.Add(userRole);
                    }
                }

                if (await _userRepository.SaveAllAsync())
                {
                    await _context.SaveChangesAsync();
                    return Ok(new
                    {
                        Status = 200,
                        Message = "User Updated Successfully"
                    });
                }
                else
                {
                    return BadRequest(new
                    {
                        Status = 400,
                        Message = "Failed To Update User",

                    });
                }
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Status = 500,
                    Message = $"Failed To Update User: {ex.Message}"
                });
            }
        }

        [HttpPost("AddUserRole")]
        public async Task<object> AddUserRole([FromBody] UserRoleDto userRoleDto)
        {
            try
            {
                var roleData = await _context.UserRoles
     .Where(x => x.UserId == userRoleDto.UserId)
     .ToListAsync();

                if (roleData.Any())
                {
                    _context.UserRoles.RemoveRange(roleData);
                    await _context.SaveChangesAsync();
                }
                var rolemapping = new AppUserRole
                {
                    UserId = userRoleDto.UserId,
                    RoleId = userRoleDto.RoleId
                };
                _context.UserRoles.Add(rolemapping);

                if (await _userRepository.SaveAllAsync())
                {
                    return new
                    {
                        Status = 200,
                        Message = "Data Added Successfully"
                    };
                }
                else
                {
                    return new
                    {
                        Status = 400,
                        Message = "Failed To Add Data"
                    };
                }
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }

        }

        [HttpGet("UsersList")]
        public async Task<List<UserDto>> UsersList(string? Search)
        {
            var userList = await _userRepository.UserDropdown(Search);
            return userList;
        }
        [HttpPost("DeleteUser")]
        public async Task<object> DeleteUsers(int Id)
        {
            try
            { 
                var branchMappings = _context.UserBranchMappings.Where(x => x.UserId == Id);
                _context.UserBranchMappings.RemoveRange(branchMappings);
                
                var warehouseMappings = _context.UserWarehouseMappings.Where(x => x.UserId == Id);
                _context.UserWarehouseMappings.RemoveRange(warehouseMappings);
                // Remove all user roles for this user
                var userRoles = _context.UserRoles.Where(x => x.UserId == Id);
                _context.UserRoles.RemoveRange(userRoles);
                // Remove user
                var data = await _userRepository.GetUserById(Id);
                _userRepository.DeleteUser(data);
                if (await _userRepository.SaveAllAsync())
                {
                    return new
                    {
                        Status = 200,
                        Message = "Data Deleted Successfully"
                    };
                }
                else
                {
                    return new
                    {
                        Status = 400,
                        Message = "Failed To Add Data"
                    };
                }
            }
            catch (Exception ex)
            {
                return new
                {
                    Status = 500,
                    Message = ex.Message
                };
            }

        }

    }
}