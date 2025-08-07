using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class QualityChecklistLines : AuditableEntities
    {
        public int ChecklistLineId { get; set; }
        public int ChecklistHeaderId { get; set; }
        public string Section { get; set; }
        public string Specifications { get; set; }
        public string Description { get; set; }
        public bool IsActive { get; set; } = true;
        [ForeignKey("ChecklistHeaderId")]
        public QualityChecklistHeader QualityChecklistHeader { get; set; }
    }

}