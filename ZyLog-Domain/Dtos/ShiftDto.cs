namespace Zylog_Domain.Dtos
{
    public class ShiftDto
    {
        public int ShiftId { get; set; }
        public string ShiftName { get; set; }
        public DateTime ShiftFrom { get; set; }
        public DateTime ShiftTo { get; set; }
        public bool IsActive { get; set; }
    }
} 