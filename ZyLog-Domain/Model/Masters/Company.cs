using System.ComponentModel.DataAnnotations.Schema;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{

    public class Company : AuditableEntities
    {
        public int CompanyId { get; set; }
        public string CompanyName { get; set; }
        public string Address { get; set; }

        [Column("Country/Region")]
        public string CountryRegion { get; set; } 
        public string PrintingHeader { get; set; }
        public string? TelephoneNumber1 { get; set; }
        public bool IsActive { get; set; } = true;
        public ICollection<Branch> Branches { get; set; }
        public ICollection<AppUser> AppUsers { get; set; }
         
    }


}
