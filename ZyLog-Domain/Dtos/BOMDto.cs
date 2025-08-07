namespace Zylog_Domain.Dtos
{
    public class BOMDto
    {
        public int BomId { get; set; }
        public int ItemId { get; set; }
        public int ParentItemId { get; set; }
        public int Quantity { get; set; }
        public bool IsActive { get; set; } = true;
      
        public string? ItemNo { get; set; }
        public string? ParentItemNo { get; set; }
    }
} 