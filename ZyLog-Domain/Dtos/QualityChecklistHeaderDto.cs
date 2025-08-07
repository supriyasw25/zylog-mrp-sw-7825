using System.Collections.Generic;

namespace Zylog_Domain.Dtos
{
    public class QualityChecklistHeaderDto
    {
        public int ChecklistHeaderId { get; set; }
        public string ChecklistNumber { get; set; }
        public int NumberOfPoints { get; set; }
        public bool IsActive { get; set; }
        public List<QualityChecklistLineDto> QualityChecklistLines { get; set; }

    }
    public class QualityChecklistLineDto
    {
        public int ChecklistLineId { get; set; }
        public int ChecklistHeaderId { get; set; }
        public string Section { get; set; }
        public string Specifications { get; set; }
        public string Description { get; set; }
        public bool IsActive { get; set; }  
    }
} 