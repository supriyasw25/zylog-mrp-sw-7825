using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Zylog_Domain.Model.Masters
{
    public class EnumMaster
    {
        public int EnumId { get; set; }
        public string? EnumType { get; set; }
        public int? EnumValue { get; set; }
        public string? EnumName { get; set; }
    }

}
