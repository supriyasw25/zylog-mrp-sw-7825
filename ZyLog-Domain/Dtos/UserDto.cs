namespace Zylog_Domain.Dtos
{
#nullable disable
    public class UserDto
    {
        public int Id { get; set; }
        public string FirstName { get; set; }
        public string UserName { get; set; }
        public string MiddelName { get; set; }
        public string LastName { get; set; }
        public string email { get; set; }
        public string phonenumber { get; set; }
        public string Location { get; set; }
        public string ProfilePicture { get; set; }
        public string Usertype { get; set; }
        public string CompanyName { get; set; }
        public string Gender { get; set; }
        public int CompanyId { get; set; }
        public int UsertypeId { get; set; }
        public string? Password { get; set; }
        public string? Designation { get; set; }
        public string? Department { get; set; }
        public List<int> BranchIds { get; set; }
        public List<int> WarehouseIds { get; set; }
        public List<string> BranchNames { get; set; }
        public List<string> WarehouseNames { get; set; }
        public List<int> RoleIds { get; set; }
        public bool? IsActive { get; set; }
    }

    public class AddUserDto
    {
        public int Id { get; set; }
        public string UserName { get; set; }
        public string email { get; set; }
        //public string? PromoCode { get; set; }
        //public string? Key { get; set; }
        public int CompanyId { get; set; }
        public int UsertypeId { get; set; }
        public string? Password { get; set; }
        public string? FirstName { get; set; }
        public string? MiddelName { get; set; }
        public string? LastName { get; set; }
        public string? phonenumber { get; set; }
        public string? Location { get; set; }
        public string? ProfilePicture { get; set; }
        public string? Gender { get; set; }
        public string? Designation { get; set; }
        public string? Department { get; set; }
        public List<int> BranchIds { get; set; }
        public List<int> WarehouseIds { get; set; }
        public List<string> BranchNames { get; set; }
        public List<string> WarehouseNames { get; set; }
        public List<int> RoleIds { get; set; } // Changed to support multiple roles




    }

    public class UserRoleDto
    {
        public int UserId { get; set; }
        public int RoleId { get; set; }

    }

    public class AddUserRoleDto
    {
        public List<int> UsersId { get; set; }
        public int RoleId { get; set; }

    }
    public class UpdateUserRoleDto
    {
        public int UserId { get; set; }
        public int RoleId { get; set; }

    }
}