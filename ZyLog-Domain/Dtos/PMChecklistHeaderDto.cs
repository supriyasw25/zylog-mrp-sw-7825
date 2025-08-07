using System;
using System.Collections.Generic;

namespace Zylog_Domain.Dtos
{
    public class PMChecklistHeaderDto
    {
        public int PMChecklistId { get; set; }
        public string ChecklistNumber { get; set; }
        public bool IsActive { get; set; }
        public List<PMChecklistLineDto> PMChecklistLines { get; set; }
    }
    public class PMChecklistLineDto
    {
        public int PMChecklistlineId { get; set; }
        public int PMChecklistId { get; set; }
        public int Section { get; set; }
        public string Header { get; set; }
        public string Specifications { get; set; }
        public string Description { get; set; }
        public string RevisionNo { get; set; }
        public bool IsActive { get; set; }
        public DateTime? WRF { get; set; }
    }
} 