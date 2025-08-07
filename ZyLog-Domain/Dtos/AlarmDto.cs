namespace Zylog_Domain.Dtos
{
    public class AlarmDto
    {
        public int AlarmId { get; set; }
        public string AlarmName { get; set; }
        public string ParameterName { get; set; }
        public decimal Min { get; set; }
        public decimal Max { get; set; }
        public int MachineId { get; set; }
        public string? MachineName { get; set; } // For display
        public bool IsActive { get; set; }
    }
} 