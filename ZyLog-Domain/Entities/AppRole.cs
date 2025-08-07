using Microsoft.AspNetCore.Identity;
using Zylog_Domain.Model.Masters;

namespace Zylog_Domain.Entities
{
    public class AppRole : IdentityRole<int>
    { 
        public ICollection<AppUserRole> UserRoles { get; set; } 
        public ICollection<RoleMenuMapping> RoleMenuMapping { get; set; }

    }
}
