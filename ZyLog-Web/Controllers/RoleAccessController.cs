using Zylog_Domain;
using Zylog_Domain.Data;
using Zylog_Domain.Dtos;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Model.Masters;
using Microsoft.AspNetCore.Mvc;
using System.Security.Cryptography;

namespace Zylog_Web.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class RoleAccessController: ControllerBase
    {
        private readonly IRoleAccessRepository _accessRepository;
        private readonly DataContext _context;

        public RoleAccessController(IRoleAccessRepository accessRepository,DataContext context)
        {
            _accessRepository = accessRepository;
            _context=context;
        }


        [HttpGet("GetRoleAccessList")]
        public async Task<List<RoleMenuMappingDto>> GetRoleAccessList(int RoleId)
        {
            var accessList = await _accessRepository.GetRoleAccessList(RoleId);
            return accessList;
        }

        [HttpPost("AddRoleAccess")]
        public async Task<object> AddRoleAccess(AddRoleAccessDto accessDto)
        {
          try
            {
              var roleData= await _accessRepository.GetRoleAccessDetails(accessDto.RoleId);
                  _context.RemoveRange(roleData);
                  _context.SaveChanges();
              foreach(var role in accessDto.MenusId)
              {
                 var rolemapping = new RoleMenuMapping
                 {
                     MenuId = role,
                     RoleId = accessDto.RoleId,
                     ComapanyId = accessDto.CompanyId,
                     BranchId = accessDto.BranchId,
                     WarehouseId = accessDto.WarehouseId
                 };
                _accessRepository.AddRoleAccess(rolemapping);
              }
              if(await _accessRepository.SaveAllAsync())
              {
                  return new 
                  {
                      Status=200,
                      Message="Data Added Successfully"
                  };
              }
              else
              {
                  return new 
                  {
                      Status=400,
                      Message="Failed To Add Data"
                  };
              }
            }
         catch (Exception ex)
            {
              return BadRequest(ex.Message);
            }           
        }

        [HttpGet("RoleAccessList")]
        public async Task<List<RoleAccessListDto>> RoleAccessList(int RoleId)
        {
            var accessList = await _accessRepository.RoleAccessList(RoleId);
            return accessList;
        }

        [HttpGet("RoleDropdown")]
        public async Task<List<RoleDto>> RoleDropdown(string? Search)
        {
            var roleDropdown = await _accessRepository.RoleNamDropdown(Search);
            return roleDropdown;
        }

        [HttpGet("MenuNameList")]
        public async Task<List<MenuListDto>> MenuNameList(string? Search)
        {
            var menuList = await _accessRepository.MenuNameList(Search);
            return menuList;
        }
         

    }
}