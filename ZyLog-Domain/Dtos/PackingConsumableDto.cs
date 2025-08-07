namespace Zylog_Domain.Dtos
{
    public class PackingConsumableDto
    {
        public int ConsumbleId { get; set; }
        public string ConsumableNumber { get; set; }
        public string ConsumableName { get; set; }
        public string UnitofMeasure { get; set; }
        public string PerUnitPrice { get; set; }
        public bool IsActive { get; set; }
    }
} 