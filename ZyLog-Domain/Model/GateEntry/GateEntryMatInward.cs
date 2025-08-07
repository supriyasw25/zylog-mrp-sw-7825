using System.ComponentModel.DataAnnotations.Schema;
using Zylog_Domain.Entities;
using System.ComponentModel.DataAnnotations;
using Zylog_Domain.Model.DropdownMasters;
using Zylog_Domain.Model.GateEntry;
using Zylog_Domain.Model.UnloadingSlips;

namespace Zylog_Domain.Model.Masters
{
    public class GateEntryMatInward : AuditableEntities
    {
        public int GateEntryMatInwardId { get; set; }
        public int BrId { get; set; } //branch master 
        public int DepartmentId { get; set; } // department table
        public int TransporterId { get; set; } // Trnsporter table

        public string? GateEntryMatInwardNumber { get; set; }  //autogenrate logicwise
        public string? DocumentType { get; set; } //enum POType
        public string? DocumentNo { get; set; } //po number
        public string? SupplierCode { get; set; }
        public string? SupplierName { get; set; }
        public string? InvoiceNumber { get; set; }  
        public DateTime? InvoiceDate { get; set; } //DocumentPostingDate
        public decimal? SupplierInvoiceAmount { get; set; }
        public string? TypeOfInward { get; set; } //enum ? values
        public string? BaseDocumentNo { get; set; }
        public decimal? GrossWeightOfVehicle { get; set; }
        public string? DriverName { get; set; }
        public string? DriverContactNo { get; set; }
        public string? LrNo { get; set; }
        public DateTime? LrDate { get; set; }
        
        // Right side fields
        public DateTime? DocDate { get; set; }
        public string? InTime { get; set; }
        public DateTime? OutDate { get; set; }        
        public string? VehicleNo { get; set; }
        public string? EmployeeName { get; set; }       
        public string? Observation { get; set; }
        public decimal? GrossWtOfEmptyVehicle { get; set; }
        public string? PhotoOfMaterial { get; set; } // saved file name with extension
        public string? PhotoOfMaterialOriginalName { get; set; } // original name from user
        public string? PhotoOfMaterialFilePath { get; set; } // relative or absolute path
        public string? PhotoOfVehicleNo { get; set; } // saved file name with extension
        public string? PhotoOfVehicleNoOriginalName { get; set; } // original name from user
        public string? PhotoOfVehicleNoFilePath { get; set; } // relative or absolute path
        
        public bool IsActive { get; set; } = true;
        public string? Remark { get; set; }
        
        // Navigation properties
        [ForeignKey("BrId")]
        public Branch? Branch { get; set; }

        [ForeignKey("DepartmentId")]
        public Department? Department { get; set; }

        [ForeignKey("TransporterId")]
        public Transporter? Transporter { get; set; }

        public ICollection<GateEntryMatInwardItem>? Items { get; set; } 
        public ICollection<UnloadingSlip>? UnloadingSlips { get; set; }

    }

}
