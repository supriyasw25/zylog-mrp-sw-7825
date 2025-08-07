namespace Zylog_Domain.Dtos
{
    public class StageCycleTimeDto
    {
        public int StageId { get; set; }
        public string StageName { get; set; }
        public string StageDescription { get; set; }
        public decimal CycleTime { get; set; }
        public bool IsActive { get; set; }
    }
} 