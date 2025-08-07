using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class Reason :AuditableEntities
    {
        public int ReasonId { get; set; }

        public string ReasonName { get; set; }

        public string ReasonDescription { get; set; }
        public int FaultId { get; set; }

        public bool IsActive { get; set; } = true;
        
    }
}