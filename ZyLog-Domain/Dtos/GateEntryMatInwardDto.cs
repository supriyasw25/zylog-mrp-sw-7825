namespace Zylog_Domain.Dtos
{
    public class GateEntryMatInwardDto
    {
        public int GateEntryMatInwardId { get; set; }
        public int BrId { get; set; }
        public int DepartmentId { get; set; }
        public int TransporterId { get; set; }
        
        // Basic Information
        public string? GateEntryMatInwardNumber { get; set; }
        public string? DocumentType { get; set; }
        public string? DocumentNo { get; set; }
        public string? SupplierCode { get; set; }
        public string? SupplierName { get; set; }
        public string? InvoiceNumber { get; set; }
        public DateTime? InvoiceDate { get; set; }
        public decimal? SupplierInvoiceAmount { get; set; }
        public string? TypeOfInward { get; set; }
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
        
        // Branch, Department and Transporter names for display
        public string? BranchName { get; set; }
        public string? DepartmentName { get; set; }
        public string? TransporterName { get; set; }
        
        public bool IsActive { get; set; }
        public string? Remark { get; set; }
        
        // Metadata
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
    }

    public class GateEntryMatInwardItemDto
    {
        public int GateEntryMatInwardItemId { get; set; }
        public int GateEntryMatInwardId { get; set; }
        public int ItemId { get; set; }
        public string? Code { get; set; }
        public string? Description { get; set; }
        public decimal? BaseQty { get; set; }
        public decimal? ActualQty { get; set; }
        public string? FreeText { get; set; }
    }

    public class GateEntryMatInwardWithItemsDto : GateEntryMatInwardDto
    {
        public List<GateEntryMatInwardItemDto> Items { get; set; } = new List<GateEntryMatInwardItemDto>();
    }
}
