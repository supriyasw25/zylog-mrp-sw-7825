using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Zylog_Domain.Entities;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Model.UnloadingSlips;

namespace Zylog_Domain.Model.GateEntry    
{
    public class GateEntryMatInwardItem : AuditableEntities
    {
        public int GateEntryMatInwardItemId { get; set; }
        public int GateEntryMatInwardId { get; set; } //gateentrymatinward 
        public int ItemId { get; set; }  //item master

        public string? Code { get; set; }
        public string? Description { get; set; }
        public decimal? BaseQty { get; set; }
        public decimal? ActualQty { get; set; }
        public string? FreeText { get; set; }

        // Navigation property
        [ForeignKey("GateEntryMatInwardId")]
        public GateEntryMatInward? GateEntryMatInward { get; set; }

        [ForeignKey("ItemId")]
        public Item? Item { get; set; }
        
        public ICollection<UnloadingSlip> UnloadingSlips { get; set; } 
    }
    
} 