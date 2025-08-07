using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;
using Zylog_Domain.Model.GateEntry;

namespace Zylog_Domain.Model.Masters
{
    public class Item : AuditableEntities
    {

        public int ItemId { get; set; }
        public int? CompanyId { get; set; }
        public string ItemNo { get; set; }
        public string ItemDescription { get; set; }
        public string ForeignName { get; set; }
        public int ItemGroup { get; set; }
        public string ItemGrpName { get; set; }
        public string TaxLiable { get; set; }
        public string PurchasingItem { get; set; }
        public string SalesItem { get; set; }
        public string InventoryItem { get; set; }
        public string? DefaultWarehouse { get; set; }
        public string? PurchasingUoM { get; set; }
        public int ItemsperPurchasingUnit { get; set; }
        public int MinimumInventoryLevel { get; set; }
        public int MaximumInventoryLevel { get; set; }
        public string? SalesUoM { get; set; }
        public string? NoofItemsperSalesUnit { get; set; }
        public string ValuationMethod { get; set; }
        public string ManageBatchNo { get; set; }
        public string Active { get; set; }
        public DateTime? ActiveFrom { get; set; }
        public DateTime? ActiveTo { get; set; }
        public string? Inactive { get; set; }
        public DateTime? InactiveFrom { get; set; }
        public DateTime? InactiveTo { get; set; }
        public string ItemType { get; set; }
        public string IssueMethod { get; set; }
        public string InventoryUoM { get; set; }
        public string PlanningMethod { get; set; }
        public string ProcurementMethod { get; set; }
        public string? OrderInterval { get; set; }
        public int?  OrderMultiple { get; set; }
        public int? MinimumOrderQuantity { get; set; }
        public DateTime? LeadTime { get; set; }
        public int? ChapterID { get; set; }
        public string? HSNCode { get; set; }
        public string? SUBGROUP { get; set; }
        public string?  SubgrpName { get; set; } 
        public decimal? UoMFactorinKgs { get; set; }
        public int? UoMFactorinSqMeter { get; set; } 
        public string? LENGTH { get; set; }
        public string? WIDTH { get; set; }
        public decimal? THICKNESS { get; set; }
        public string?   InCmgQC { get; set; }
        public string? InProcessQC { get; set; }
        public string? OutgngQC { get; set; }
        public string? GenericName { get; set; }
        public int? SampleSize { get; set; }
        public string? SCRAPITEM { get; set; }
        public int? QAStatus { get; set; }
        public decimal? DENSITY { get; set; }
        public string? TEXTURE { get; set; }
        public bool IsActive { get; set; } = true;
        [ForeignKey("CompanyId")]
        public Company Company { get; set; }
        public ICollection<BOM> BOMs { get; set; }
        public ICollection<GateEntryMatInwardItem> GateEntryMatInwardItem { get; set; }
        public ICollection<GateEntryOutwardForGoodsItem> GateEntryOutwardForGoodsItem { get; set; }

    }
}