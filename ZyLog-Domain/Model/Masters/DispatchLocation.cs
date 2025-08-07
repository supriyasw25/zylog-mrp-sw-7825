using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class DispatchLocation : AuditableEntities
    {
        public int DispatchLocationId { get; set; }

        public string DispatchLoCationName { get; set; }

        public string DispatchlocationType { get; set; }

        public bool IsActive { get; set; } = true;
 
    }

}