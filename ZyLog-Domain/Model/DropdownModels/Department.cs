using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Model.GateEntry;
using Zylog_Domain.Model.Masters;

namespace Zylog_Domain.Model.DropdownMasters
{
    public class Department
    {
        public int DepartmentId { get; set; }
        public string DepartmentName { get; set; }
        public bool IsActive { get; set; } = true;

        // Navigation properties
        public ICollection<GateEntryMatInward> GateEntryMatInwards { get; set; } 
        public ICollection<GateEntryOutwardForGoods> GateEntryOutwardForGoods { get; set; }
    }
}