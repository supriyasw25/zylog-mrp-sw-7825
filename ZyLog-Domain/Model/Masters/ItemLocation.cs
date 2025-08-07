using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class ItemLocation : AuditableEntities
    { 
        public int ItemLocationId { get; set; } 
        public int BranchId { get; set; }
        public int CompanyId { get; set; }
        public int ItemId { get; set; } 
        public string LocationName { get; set; }
        public string Description { get; set; }
        public string LocationType { get; set; } 
        public string Length { get; set; }
        public string Breadth { get; set; }
        public string Height { get; set; } 
        public int MaxWeightCapacity { get; set; }
        public int MaxWeightNumber { get; set; } 
        public bool EnabledFlag { get; set; }
        public bool IsActive { get; set; } = true;
        [ForeignKey("BranchId")]
        public virtual Branch Branch { get; set; }
        [ForeignKey("CompanyId")]
        public virtual Company Company { get; set; }
        [ForeignKey("ItemId")]
        public virtual Item Item { get; set; }
    }


}