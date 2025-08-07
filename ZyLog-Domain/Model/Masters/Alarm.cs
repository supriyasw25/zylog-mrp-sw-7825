using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class Alarm :AuditableEntities
    { 
    public int AlarmId { get; set; }
    public string AlarmName { get; set; }
    public string ParameterName { get; set; }
    public decimal Min { get; set; }
    public decimal Max { get; set; } 
    public int MachineId { get; set; }
    public bool IsActive { get; set; }  = true;
    [ForeignKey("MachineId")]
    public Machine Machine { get; set; }
} 
}