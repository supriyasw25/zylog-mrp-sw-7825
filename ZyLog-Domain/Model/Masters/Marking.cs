using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class Marking :AuditableEntities
    {
        public int MarkingId { get; set; }
        public string MarkingName { get; set; }
        public string MarkingType { get; set; }
        public string MarkingDescription { get; set; }
        public string FileName { get; set; }
        public string FilePath { get; set; }
        public string Filetype { get; set; }
        public bool IsActive { get; set; } 
    }

}
