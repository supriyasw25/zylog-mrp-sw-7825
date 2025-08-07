using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class RoleMenuMapping
    {
        [Key]
        public int RoleMenuMappingId { get; set; } 
        public int  MenuId { get; set; }   
        public int RoleId { get; set; } 
        public int? ComapanyId { get; set; } 
        public int?  BranchId { get; set; } 
        public int?  WarehouseId { get; set; }  
        public bool IsActive { get; set; } = true;

        [ForeignKey("MenuId")]
        public  Menu Menu { get; set; }
        [ForeignKey("RoleId")]
        public AppRole AppRole { get; set; }
    }

}