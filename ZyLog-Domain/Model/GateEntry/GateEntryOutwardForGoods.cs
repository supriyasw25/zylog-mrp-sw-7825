using System.ComponentModel.DataAnnotations.Schema;
using Zylog_Domain.Entities;
using Zylog_Domain.Model.DropdownMasters;
using Zylog_Domain.Model.Masters;

namespace Zylog_Domain.Model.GateEntry
{
    public class GateEntryOutwardForGoods : AuditableEntities
    {
        public int GateEntryOutwardForGoodsId { get; set; }
        public int BrId { get; set; } // branch master
        public int DepartmentId { get; set; } // department table
        public int TransporterId { get; set; } // Trnsporter table
        
        // Basic Information
        public string? DocumentType { get; set; } //enum POType
        public string? DocumentNo { get; set; } //po number
        public string? Series { get; set; }
        public DateTime? DocDate { get; set; }
        public string? ArInvoiceNo { get; set; }
        public string? DestinationType { get; set; } //enum
        public string? Vehicle { get; set; }
        public string? VehicleNo { get; set; }
        public string? NameOfEmployee { get; set; }
        public string? PhotoOfVehicleNo { get; set; }
        public string? PhotoOfMaterial { get; set; }
        
        // Right side fields
        public string? DocNum { get; set; } //??
        public string? OutTime { get; set; }
        public string? CustomerName { get; set; }
        public string? DestinationName { get; set; }      
        public string? DriverContactNo { get; set; }
        public decimal? GrossWeightOfVehicle { get; set; }
        public string? DriverName { get; set; }

        // Metadata
        public bool IsActive { get; set; } = true;        
        // Remarks
        public string? Remark { get; set; }
        
        // Navigation properties
        [ForeignKey("BrId")]
        public Branch ? Branch { get; set; }

        [ForeignKey("DepartmentId")]
        public Department? Department { get; set; }

        [ForeignKey("TransporterId")]
        public Transporter? Transporter { get; set; }
        
        public ICollection<GateEntryOutwardForGoodsItem>? Items { get; set; } 

    }

}
