using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class StageCycleTime :AuditableEntities
    {
        public int StageId { get; set; }
        public string StageName { get; set;}
        public string StageDescription { get; set; }
        public decimal CycleTime { get; set; }
        public bool IsActive { get; set; } = true;
    }
}