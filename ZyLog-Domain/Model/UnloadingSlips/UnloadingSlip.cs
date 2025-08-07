using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;
using Zylog_Domain.Model.GateEntry;
using Zylog_Domain.Model.Masters;

namespace Zylog_Domain.Model.UnloadingSlips
{
    public class UnloadingSlip : AuditableEntities
    {
        public int UnloadingSlipId { get; set; }
        public int GateEntryMatInwardId { get; set; } // Foreign key to GateEntryMatInward
        public int GateEntryMatInwardItemId { get; set; } // Foreign key to GateEntryMatInwardItem
        public int BranchId { get; set; } // Foreign key to Branch
        public string GRRNumber { get; set; }
        public DateTime GRRDate { get; set; }
        public string BatchNo { get; set; }
        public string InvoiceNo { get; set; }
        public string QrCodeSerialNo { get; set; }
        public decimal Quantity { get; set; }
        public decimal UnloadQty { get; set; }
        public bool IsActive { get; set; }

        // Navigation properties
        public GateEntryMatInward GateEntryMatInward { get; set; }
        public GateEntryMatInwardItem GateEntryMatInwardItem { get; set; }
        public Branch Branch { get; set; }
 
    }
}