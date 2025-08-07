using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class UserBranchMapping
    {
        public int UserBranchMappingId { get; set; }
        public int? UserId { get; set; }
        public int? BranchId { get; set; }
        public bool IsActive { get; set; } = true;
        [ForeignKey("UserId")]
        public AppUser User { get; set; }
        [ForeignKey("BranchId")]
        public Branch Branch { get; set; }
    }
}