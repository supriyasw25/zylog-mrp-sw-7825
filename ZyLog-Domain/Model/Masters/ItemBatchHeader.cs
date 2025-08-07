using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Zylog_Domain.Model.Masters
{
    public class ItemBatchHeader
    {
        public int Id { get; set; }
        public string? BatchNumber { get; set; }
        public string? CreatedBy { get; set; }
        public DateTime? CreatedDate { get; set; }
        public int? TotalRecords { get; set; }
        public int? ValidRecords { get; set; }
        public int? ErrorRecords { get; set; }
    }
}
