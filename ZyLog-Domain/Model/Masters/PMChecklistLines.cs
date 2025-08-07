using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class PMChecklistLines : AuditableEntities
    {
        public int PMChecklistlineId { get; set; }
        public int PMChecklistId { get; set; }
        public int Section { get; set; }
        public string Header { get; set; }
        public string Specifications { get; set; }
        public string Description { get; set; }
        public string RevisionNo { get; set; }
        public bool IsActive { get; set; } = true;
        public DateTime? WRF { get; set; }
        [ForeignKey("PMChecklistId")]
        public PMChecklistHeader PMChecklistHeader { get; set; }
    }
}