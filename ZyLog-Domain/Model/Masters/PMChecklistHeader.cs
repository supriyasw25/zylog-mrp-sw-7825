using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class PMChecklistHeader : AuditableEntities
    {
        public int PMChecklistId { get; set; }
        public string ChecklistNumber { get; set; }
        public bool IsActive { get; set; }  = true;
        public virtual ICollection<PMChecklistLines> PMChecklistLines { get; set; }
        public virtual ICollection<PMCheckSheetEntry> PMCheckSheetEntries { get; set; }
    }
}