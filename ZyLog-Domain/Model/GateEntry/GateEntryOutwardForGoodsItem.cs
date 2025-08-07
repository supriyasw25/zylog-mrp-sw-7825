using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Zylog_Domain.Entities;
using Zylog_Domain.Model.GateEntry;

namespace Zylog_Domain.Model.Masters
{
    public class GateEntryOutwardForGoodsItem : AuditableEntities
    {
        public int GateEntryOutwardForGoodsItemId { get; set; }
        public int GateEntryOutwardForGoodsId { get; set; } //gateentryoutwardforgoods
        public int ItemId { get; set; }  //item master
        public string? Code { get; set; }
        public string? Description { get; set; }
        public decimal? BaseQty { get; set; }
        public decimal? ActualQty { get; set; }
        public string? FreeText { get; set; }

        // Navigation property
        [ForeignKey("GateEntryOutwardForGoodsId")]
        public GateEntryOutwardForGoods? GateEntryOutwardForGoods { get; set; }
        
        [ForeignKey("ItemId")]
        public Item? Item { get; set; }
    }
} 