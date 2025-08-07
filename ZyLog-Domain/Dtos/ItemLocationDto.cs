namespace Zylog_Domain.Dtos
{
    public class ItemLocationDto
    {
        public int ItemLocationID { get; set; }
        public int BranchId { get; set; }
        public int CompanyId { get; set; }
        public int ItemId { get; set; }
        public string LocationName { get; set; }
        public string ItemName { get; set; }
        public string BranchName{ get; set; }
        public string CompanyName{ get; set; }
        public string Description { get; set; }
        public string LocationType { get; set; }
        public string Length { get; set; }
        public string Breadth { get; set; }
        public string Height { get; set; }
        public int MaxWeightCapacity { get; set; }
        public int MaxWeightNumber { get; set; }
        public bool EnabledFlag { get; set; }
        public bool IsActive { get; set; } 
    }
} 