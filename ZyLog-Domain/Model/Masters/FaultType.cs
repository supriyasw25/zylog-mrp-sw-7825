using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class FaultType : AuditableEntities
    {
        public int FaultId { get; set; }

        public string FaultTypeName { get; set; }

        public string FaultTypeDescription { get; set; }

        public bool IsActive { get; set; }
 
    }
}
 