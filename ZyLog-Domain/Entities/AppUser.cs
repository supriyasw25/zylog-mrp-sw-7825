using System.ComponentModel.DataAnnotations.Schema;
using DocumentFormat.OpenXml.ExtendedProperties;
using Microsoft.AspNetCore.Identity;


namespace Zylog_Domain.Entities
{
    #nullable disable

    public class AppUser : IdentityUser<int>
    {
        public DateTime Created { get; set; } = DateTime.Now;
        public DateTime LastActive { get; set; } = DateTime.Now;
        public string? FirstName { get; set; } 
        public string? MiddleName { get; set; }
        public string? LastName { get; set; } 
        public string? Location { get; set; }
        public string? ProfilePicture { get; set; }
        public string? Gender { get; set; }
        public string? Department { get; set; }
        public string?  Designation { get; set; }
        public bool? IsActive { get; set; }
        public int? CompanyId { get; set; }
        public int? UsertypeId { get; set; }
        [ForeignKey("CompanyId")]
        public Company Company { get; set; }
        [ForeignKey("UsertypeId")]
        public UserType UserType { get; set; }
        public ICollection<AppUserRole> UserRoles { get; set; }
    }
}
