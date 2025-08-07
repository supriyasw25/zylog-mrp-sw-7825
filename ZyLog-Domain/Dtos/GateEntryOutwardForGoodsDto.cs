namespace Zylog_Domain.Dtos
{
    public class GateEntryOutwardForGoodsDto
    {
        public int GateEntryOutwardForGoodsId { get; set; }
        public int BrId { get; set; }
        public int DepartmentId { get; set; }
        public int TransporterId { get; set; }
        
        // Basic Information
        public string? DocumentType { get; set; }
        public string? DocumentNo { get; set; }
        public string? Series { get; set; }
        public DateTime? DocDate { get; set; }
        public string? ArInvoiceNo { get; set; }
        public string? DestinationType { get; set; }
        public string? Vehicle { get; set; }
        public string? VehicleNo { get; set; }
        public string? NameOfEmployee { get; set; }
        public string? PhotoOfVehicleNo { get; set; }
        public string? PhotoOfMaterial { get; set; }
        
        // Right side fields
        public string? DocNum { get; set; }
        public string? OutTime { get; set; }
        public string? CustomerName { get; set; }
        public string? DestinationName { get; set; }
        public string? DriverContactNo { get; set; }
        public decimal? GrossWeightOfVehicle { get; set; }
        public string? DriverName { get; set; }
        
        // Branch, Department and Transporter names for display
        public string? BranchName { get; set; }
        public string? DepartmentName { get; set; }
        public string? TransporterName { get; set; }
        
        // Metadata
        public bool IsActive { get; set; } = true;
        public string? Remark { get; set; }
        
        // Metadata
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
    }

    public class GateEntryOutwardForGoodsItemDto
    {
        public int GateEntryOutwardForGoodsItemId { get; set; }
        public int GateEntryOutwardForGoodsId { get; set; }
        public int ItemId { get; set; }
        public string? Code { get; set; }
        public string? Description { get; set; }
        public decimal? BaseQty { get; set; }
        public decimal? ActualQty { get; set; }
        public string? FreeText { get; set; }
    }

    public class GateEntryOutwardForGoodsWithItemsDto : GateEntryOutwardForGoodsDto
    {
        public List<GateEntryOutwardForGoodsItemDto> Items { get; set; } = new List<GateEntryOutwardForGoodsItemDto>();
    }
}
