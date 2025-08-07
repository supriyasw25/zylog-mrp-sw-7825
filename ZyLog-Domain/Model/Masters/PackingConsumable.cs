using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class PackingConsumable : AuditableEntities
    {
        public int ConsumbleId { get; set; }
        public string ConsumableNumber { get; set; }
        public string ConsumableName { get; set; }
        public string UnitofMeasure { get; set; }
        public string PerUnitPrice { get; set; }
        public bool IsActive { get; set; } = true;
    }
}