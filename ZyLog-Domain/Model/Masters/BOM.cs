using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class BOM : AuditableEntities
    { 
    public int BomId { get; set; }
    public int ItemId { get; set; }
    public int  ParentItemId { get; set; }
    public int Quantity { get; set; }
    public bool IsActive { get; set; } = true;
    [ForeignKey("ItemId")]
    public Item Item { get; set; }
    [ForeignKey("ParentItemId")]
    public Item ParentItem { get; set; }
    }
}