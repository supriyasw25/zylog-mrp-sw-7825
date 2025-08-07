using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace Zylog_Domain.Model.Masters
{
    public class Menu
    {
        [Key]
        public int MenuId { get; set; }
        public string? MenuName { get; set; }
        public int? ParentId { get; set; }
        public int? Level { get; set; }
        public int? Sequence { get; set; }
        public string? Icon { get; set; }
        public bool? IsChild { get; set; }
        public string? Route { get; set; }
        public string? ImageIcon { get; set; }
        public string? Flag { get; set; }
        public bool? IsImage { get; set; }
        public bool? IsRoute { get; set; }
        public bool? IsIcon { get; set; }
        public bool IsActive { get; set; } = true;
        
        public ICollection<RoleMenuMapping> RoleMenuMapping { get; set; }
    }
}