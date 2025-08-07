namespace Zylog_Domain.Dtos
{
    public class MachineDto
    {
        public int MachineId { get; set; }
        public string MachineName { get; set; }
        public string SerialNumber { get; set; }
        public string MachineModel { get; set; }
        public string Location { get; set; }
        public string Specification { get; set; }
        public bool IsActive { get; set; }
    }
} 