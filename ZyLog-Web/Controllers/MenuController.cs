using AutoMapper;
using Zylog_Domain;
using Zylog_Domain.Extensions;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Model.Masters;
using Microsoft.AspNetCore.Mvc;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using Zylog_Domain;

namespace Zylog_Web.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class MenuController : ControllerBase
    {
        private readonly IMenuRepository _menuRepository;
        private readonly IMapper _mapper;
        public MenuController(IMenuRepository menuRepository, IMapper mapper)
        {
            _menuRepository = menuRepository;
            _mapper = mapper;
        }

        //[HttpGet("ShowMenuList")]
        //public async Task<List<MenuListDto>> ShowMenuList([FromQuery] ParameterParams parameterParams)
        //{
        //    var menuList = await _menuRepository.GetMenuList(parameterParams);
        //    Response.AddPaginationHeader(menuList.CurrentPage, menuList.PageSize,
        //            menuList.TotalCount, menuList.TotalPages);
        //    return menuList;
        //}
        [HttpGet("ShowMenuList")]
        public async Task<List<MenuListDto>> ShowMenuList([FromQuery] ParameterParams parameterParams)
        {
            var menuList = await _menuRepository.GetMenuList(parameterParams);
            return menuList;
        }


        [HttpPost("AddMenu")]
        public async Task<object> AddMenu(MenuListDto menu)
        {
            try
            {
                if (menu.ImageSrc != null)
                {
                    string folderPath = Path.Combine(Environment.CurrentDirectory, "Data", "MenuIcons");
                    string fileName = DateTime.Now.Ticks.ToString() + menu.ImageName;
                    string imagePath = Path.Combine(folderPath, fileName);
                    string base64StringData = menu.ImageSrc;
                    string cleandata = base64StringData.Substring(base64StringData.IndexOf(',') + 1);
                    byte[] data = Convert.FromBase64String(cleandata);
                    using (var ms = new MemoryStream(data))
                    {
                        using (var fs = new FileStream(imagePath, FileMode.OpenOrCreate))
                        {
                            await ms.CopyToAsync(fs);
                            fs.Flush();
                        }
                    }

                    menu.ImageIcon = Path.Combine(folderPath, fileName);
                }
                var menus = _mapper.Map<Menu>(menu);
                _menuRepository.AddNewMenu(menus);
                if (await _menuRepository.SaveAllAsync())
                {
                    return new
                    {
                        Status = 200,
                        Message = "Menu saved successfully"
                    };
                }
                else
                {
                    return new
                    {
                        Status = 400,
                        Message = "Failed to add menu"
                    };
                }
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Status = 500,
                    Message = $"Failed to add menu: {ex.Message}"
                });
            }
        }

        [HttpPost("UpdateMenu")]
        public async Task<IActionResult> UpdateMenu(MenuListDto menu)
        {
            try
            {
                var existing = await _menuRepository.GetMenuById(menu.MenusId);

                if (existing == null)
                {
                    return NotFound("Menu not found");
                }
                if (menu.ImageSrc != null)
                {
                    string folderPath = Path.Combine(Environment.CurrentDirectory, "Data", "MenuIcons");
                    string fileName = DateTime.Now.Ticks.ToString() + menu.ImageName;
                    string imagePath = Path.Combine(folderPath, fileName);
                    string base64StringData = menu.ImageSrc;
                    string cleandata = base64StringData.Substring(base64StringData.IndexOf(',') + 1);
                    byte[] data = Convert.FromBase64String(cleandata);
                    using (var ms = new MemoryStream(data))
                    {
                        using (var fs = new FileStream(imagePath, FileMode.OpenOrCreate))
                        {
                            await ms.CopyToAsync(fs);
                            fs.Flush();
                        }
                        menu.ImageIcon = Path.Combine(folderPath, fileName);
                    }
                }
                var updatedmainmenu = _mapper.Map(menu, existing);
                _menuRepository.UpdateMenu(updatedmainmenu);
                if (await _menuRepository.SaveAllAsync())
                {
                    return Ok(new
                    {
                        Status = 200,
                        Message = "Menu Updated Successfully"
                    });
                }
                else
                {
                    return BadRequest(new
                    {
                        Status = 400,
                        Message = "Failed To Update Data",

                    });
                }


            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Status = 500,
                    Message = $"Failed To Update Menu: {ex.Message}"
                });
            }
        }

        [HttpGet("GetMenuDetails")]
        public async Task<MenuListDto> GetMenuDetails(int MainMenuId)
        {
            var menu = await _menuRepository.GetMenuDetails(MainMenuId);
            return menu;
        }

        [HttpPost("DeleteMenu/{Id}")]
        public async Task<ActionResult> DeleteMenu(int Id)
        {

            var data = await _menuRepository.GetMenuById(Id);
            try
            {
                _menuRepository.DeleteMenu(data);
                if (await _menuRepository.SaveAllAsync())
                {
                    var result = new
                    {
                        Status = 200,
                        Message = "Data Deleted Successfully"
                    };
                    return Ok(result);
                }
                return BadRequest("Failed To Delete Data");

            }
            catch (Exception ex)
            {
                var result = new
                {
                    Status = 400,
                    Message = ex.Message
                };
                return BadRequest(result);

            }

        }

        [HttpGet("GetUserAccessMenuList")]
        public async Task<List<UserAccessMenuList>> GetUserAccessMenuList(string? Role)
        {
            var UserId = User.GetUserId();
            var menuList = new List<UserAccessMenuList>();
            if (Role != null && Role == "SuperAdmin")
            {
                menuList = await _menuRepository.GetSuperAdminMenuList(UserId);
            }
            else
            {
                menuList = await _menuRepository.GetUserMenuList(UserId);
            }
            return menuList;
        }
         

    }
}