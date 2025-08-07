using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
  public class Machine : AuditableEntities
  {

    public int MachineId { get; set; }

    public string MachineName { get; set; }

    public string SerialNumber { get; set; }

    public string MachineModel { get; set; }

    public string Location { get; set; }

    public string Specification { get; set; }

    public bool IsActive { get; set; }
    public ICollection<Alarm> Alarms { get; set; }
    public ICollection<PMCheckSheetEntry> PMCheckSheetEntries { get; set; }
  }
}