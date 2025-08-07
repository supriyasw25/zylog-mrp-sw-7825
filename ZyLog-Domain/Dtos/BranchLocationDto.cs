namespace Zylog_Domain.Dtos
{
    public class BranchLocationDto
    {
        public int BranchLocationId { get; set; }
        public int CompanyId { get; set; }
        public int BrId { get; set; }
        public string? CompanyName { get; set; }
        public string? BranchName { get; set; }
        public string BranchLocationName { get; set; }
        public string LocationDescription { get; set; }
        public bool IsActive { get; set; }
    }
} 