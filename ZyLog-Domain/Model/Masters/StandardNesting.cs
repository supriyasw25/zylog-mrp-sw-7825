using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class StandardNesting : AuditableEntities
    {
        [Key]
        public int NestingId { get; set; }
        public int ItemId { get; set; }
        public int MainPartId { get; set; }
         public int ChildPartId { get; set; }
        public string? PattenName { get; set; }
        public string? PattenType { get; set; }
        public string? Flag { get; set; }
        public string? FileName { get; set; }
        public string? FilePath { get; set; }
        public string? Filetype { get; set; }
        public int? SequenceNo { get; set; }
        public bool IsActive { get; set; } =true;
        [ForeignKey("ItemId")]
        public Item Item { get; set; }
    }
}