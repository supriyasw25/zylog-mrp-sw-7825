namespace Zylog_Domain.Dtos
{
    public class StandardNestingDto
    {
        public int NestingId { get; set; }
        public int ItemId { get; set; }
        public int MainPartId { get; set; }
        public int ChildPartId { get; set; }
        public string? PattenName { get; set; }
        public string? PattenType { get; set; }
        public string? ItemName { get; set; }
        public string? Flag { get; set; }
        public string? FileName { get; set; }
        public string? FilePath { get; set; }
        public string? Filetype { get; set; }
        public int? SequenceNo { get; set; }
        public bool IsActive { get; set; }
        public string? FileBase64 { get; set; } // base64 string of file
        public string? PathSrc { get; set; } // base64 string of file
    }
} 