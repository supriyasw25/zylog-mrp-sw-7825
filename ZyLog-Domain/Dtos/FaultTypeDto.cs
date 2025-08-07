namespace Zylog_Domain.Dtos
{
    public class FaultTypeDto
    {
        public int FaultId { get; set; }
        public string FaultTypeName { get; set; }
        public string FaultTypeDescription { get; set; }
        public bool IsActive { get; set; }
    }
} 