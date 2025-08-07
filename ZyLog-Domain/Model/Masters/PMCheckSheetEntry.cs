using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class PMCheckSheetEntry : AuditableEntities
    {
        public int PMEntryId { get; set; }
        public int MachineId { get; set; }
        public int PMChecklistId { get; set; }
        public DateTime CreatedDate { get; set; }
        public string Status { get; set; }
        public string Remark { get; set; }
        public bool IsActive { get; set; } = true;
        [ForeignKey("PMChecklistId")]
        public   PMChecklistHeader PMChecklistHeader { get; set; }
        [ForeignKey("MachineId")]
        public   Machine Machine { get; set; }
    }
}