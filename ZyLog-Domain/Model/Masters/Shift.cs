using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class Shift :AuditableEntities
    {
         
    public int ShiftId { get; set; }

    public string ShiftName { get; set; }

    public DateTime ShiftFrom { get; set; }

    public DateTime ShiftTo { get; set; }

    public bool IsActive { get; set; }
 
    }
}