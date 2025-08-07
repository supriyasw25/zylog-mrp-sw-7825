namespace Zylog_Domain.Dtos
{
    public class GateEntryEmptyVehiclePickupDto
    {
        public int GateEntryEmptyVehiclePickupId { get; set; }
        public int BrId { get; set; }
        
        public int TransporterId { get; set; }
        
        // Basic Information
        public string? Series { get; set; }
        public string? GatePassNo { get; set; }
        public DateTime? DocDate { get; set; }
        public string? InTime { get; set; }
        
        // Branch and Transporter names for display
        public string? BranchName { get; set; }
        public string? TransporterName { get; set; }
        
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
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        
        // Remarks
        public string? Remark { get; set; }
    }
}
