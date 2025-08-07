using System.ComponentModel.DataAnnotations.Schema;
using Zylog_Domain.Entities;
using Zylog_Domain.Model.DropdownMasters;

namespace Zylog_Domain.Model.Masters
{
    public class GateEntryEmptyVehiclePickup : AuditableEntities
    {
        public int GateEntryEmptyVehiclePickupId { get; set; }
        public int BrId { get; set; } // Branch master 
        public int TransporterId { get; set; } // transporter master
        
        // Basic Information
        public string? Series { get; set; }
        public string? GatePassNo { get; set; }
        public DateTime? DocDate { get; set; }
        public string? InTime { get; set; }       
        
        // Transporter and Vehicle Details
        public string? VehicleNo { get; set; }
        public string? GstNo { get; set; }
        public string? DriverName { get; set; }
        public string? DriverContactNo { get; set; }
        public decimal? GrossWeightOfVehicle { get; set; }
        public decimal? GrWtOfEmptyVehicle { get; set; }
        public string? PhotoOfEmptyVehicle { get; set; }
        public string? PhotoOfVehicleNo { get; set; }
        public string? PhotoOfMaterial { get; set; }
        
        // Employee and Department Info
        public string? EmployeeName { get; set; }
        public string? DepartmentName { get; set; }
        public string? Observation { get; set; }
        
        // Additional Fields
        public string? ArInvoiceNo { get; set; }
        public string? CustomerName { get; set; }
        public string? DestinationType { get; set; }
        public string? DestinationName { get; set; }
        public string? OutTime { get; set; }
        
        // Metadata
        public bool IsActive { get; set; } = true;        
        public string? Remark { get; set; }

       // Navigation properties
        [ForeignKey("BrId")]
        public Branch? Branch { get; set; }

        [ForeignKey("TransporterId")]
        public Transporter? Transporter { get; set; }

    }
}
