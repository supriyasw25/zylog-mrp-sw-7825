using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Model.GateEntry;
using Zylog_Domain.Model.Masters;

namespace Zylog_Domain.Model.DropdownMasters
{
    public class Transporter
    {
        public int TransporterId { get; set; }
        public string TransporterName { get; set; }
        public bool IsActive { get; set; } = true;

        // Navigation properties
        public ICollection<GateEntryMatInward> GateEntryMatInwards { get; set; } 
        public ICollection<GateEntryOutwardForGoods> GateEntryOutwardForGoods { get; set; }
        public ICollection<GateEntryEmptyVehiclePickup> GateEntryEmptyVehiclePickups { get; set; }
    }
}