using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class Mold : AuditableEntities
    {
        public int MoldId { get; set; }
        public string MoldNumber { get; set; }
        public string MoldName { get; set; }
        public string Description { get; set; }
        public bool IsActive { get; set; }
    }
}