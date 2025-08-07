using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;
using System.ComponentModel.DataAnnotations.Schema;

namespace Zylog_Domain.Model.Masters
{
    public class BranchLocation :AuditableEntities
    {
        public int BranchLocationId { get; set; }
        public int CompanyId { get; set; }
        public int BrId { get; set; }  
        public string BranchLocationName { get; set; }
        public string LocationDescription { get; set; }

        public bool IsActive { get; set; } = true;

        [ForeignKey("BrId")]
        public Branch Branch { get; set; }  

        [ForeignKey("CompanyId")]
        public Company Company { get; set; } 
    }

}