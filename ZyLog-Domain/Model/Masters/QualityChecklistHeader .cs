using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class QualityChecklistHeader : AuditableEntities
{
    public int ChecklistHeaderId { get; set; }
    public string ChecklistNumber { get; set; }
    public int NumberOfPoints { get; set; }
    public bool IsActive { get; set; }

    public ICollection<QualityChecklistLines> QualityChecklistLines { get; set; }
}
}