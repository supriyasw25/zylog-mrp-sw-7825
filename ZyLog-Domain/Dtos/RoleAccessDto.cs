namespace Zylog_Domain.Dtos
{
    public class RoleMenuMappingDto
    {
        public int AccessMappingId{get;set;}
        public int RoleId { get; set; }
        public int? MenusId { get; set; }
        public int? CompanyId { get; set; }
        public int? brachId { get; set; }
        public int? WarehouseId { get; set; }
        public List<int> Menus { get; set; }
    }

    public class AddRoleAccessDto
    {
        public int RoleId { get; set; }
        public int CompanyId { get; set; }
        public int BranchId { get; set; }
        public int WarehouseId { get; set; }
        public List<int> MenusId { get; set; }
    }
    public class RoleDto
    {
        public int Id { get; set; }
        public int? RoleId { get; set; }
        public string Name { get; set; }
    }
    public class RoleAccessListDto
    {
        public int RoleId { get; set; }
        public int? MenuId { get; set; }
        public string? RoleName { get; set; }
        public string? MenuName { get; set; }
        public int CompanyId { get; set; }
        public int brachId { get; set; }
        public int WarehouseId { get; set; }

        public List<int> MenusId { get; set; }
    }
}