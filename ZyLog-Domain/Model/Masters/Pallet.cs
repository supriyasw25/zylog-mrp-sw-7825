using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class Pallet : AuditableEntities
    {
        public int PalletId { get; set; }
        public string PalletNumber { get; set; }
        public string PalletName { get; set; }
        public string Status { get; set; }
        public bool IsActive { get; set; }

    }
}