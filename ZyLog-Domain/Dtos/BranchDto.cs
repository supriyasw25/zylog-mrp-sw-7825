using System.ComponentModel.DataAnnotations.Schema;
using Zylog_Domain.Model.Masters;

namespace Zylog_Domain.Dtos
{
    public class BranchDto
    {
        public int BrId { get; set; }
        public int BranchId { get; set; }
        public int? CompanyId { get; set; }
        public string BranchName { get; set; }
    public string? CompanyName { get; set; }
         
        public string BranchNameForeign { get; set; }
        public string Address { get; set; }
        public string Street { get; set; }
        public string StreetNo { get; set; }
     
        public string BuildingFloorRoom { get; set; }
        public string ZipCode { get; set; }
        public string Block { get; set; }
        public string City { get; set; }
        public string State { get; set; }

        [Column("Country/Region")]
        public string CountryRegion { get; set; }
        public bool IsActive { get; set; }
        
    }
} 