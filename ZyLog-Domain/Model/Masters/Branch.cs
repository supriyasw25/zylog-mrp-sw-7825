using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Zylog_Domain.Entities;
using Zylog_Domain.Model.GateEntry;
using Zylog_Domain.Model.UnloadingSlips;


namespace Zylog_Domain.Model.Masters
{
    public class Branch : AuditableEntities
    {
        [Key]
        public int BrId { get; set; }
        public int BranchId { get; set; }
        public int? CompanyId { get; set; }
        public string BranchName { get; set; }

        [Column("BranchName(Foreign)")]
        public string BranchNameForeign { get; set; }
        public string Address { get; set; }
        public string Street { get; set; }
        public string StreetNo { get; set; }

        [Column("Building/Floor/Room")]
        public string BuildingFloorRoom { get; set; }
        public string ZipCode { get; set; }
        public string Block { get; set; }
        public string City { get; set; }
        public string State { get; set; }

        [Column("Country/Region")]
        public string CountryRegion { get; set; }
        public bool IsActive { get; set; } = true;
        public Company Company { get; set; }
        public ICollection<Warehouse> Warehouses { get; set; }
        public ICollection<GateEntryMatInward> GateEntryMatInwards { get; set; }
        public ICollection<GateEntryOutwardForGoods> GateEntryOutwardForGoods { get; set; }
        public ICollection<GateEntryEmptyVehiclePickup> GateEntryEmptyVehiclePickups { get; set; }
        public ICollection<UnloadingSlip> UnloadingSlips { get; set; }
    }
 
}
