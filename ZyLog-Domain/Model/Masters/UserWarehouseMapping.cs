using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class UserWarehouseMapping
    {
        public int UserWarehouseMappingId { get; set; }
        public int? UserId { get; set; }
        public int? WarehouseId { get; set; }
        public bool IsActive { get; set; } = true;
        [ForeignKey("UserId")]
        public AppUser User { get; set; }
        [ForeignKey("WarehouseId")]
        public Warehouse Warehouse { get; set; }
    }
}
