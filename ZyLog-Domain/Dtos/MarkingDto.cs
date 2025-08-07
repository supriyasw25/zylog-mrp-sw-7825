namespace Zylog_Domain.Dtos
{
    public class MarkingDto
    {
        public int MarkingId { get; set; }
        public string MarkingName { get; set; }
        public string MarkingType { get; set; }
        public string MarkingDescription { get; set; }
        public string FileName { get; set; }
        public string FilePath { get; set; }
        public string Filetype { get; set; }
        public bool IsActive { get; set; }
        public int CreatedBy { get; set; }
        public DateTime CreatedDate { get; set; }
        public int UpdatedBy { get; set; }
        public DateTime UpdateDate { get; set; }
        public string? FileBase64 { get; set; } // base64 string of file
        public string? PathSrc { get; set; } // base64 string of file
    }
} 