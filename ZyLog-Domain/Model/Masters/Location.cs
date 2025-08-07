using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class Location : AuditableEntities
    {
        [Key]
        public int LocationId { get; set; }
        public int LocationCode { get; set; }
        public string Name { get; set; }
        public string Street { get; set; }
        public string Block { get; set; }
        public string ZipCode { get; set; }
        public string City { get; set; }
        [Column("Country/Region")]
        public string Country_Region { get; set; }
        public string State { get; set; }
        [Column("Building/Floor/Room")]
        public string Building_Floor_Room { get; set; }
        public bool IsActive { get; set; } = true;
        public ICollection<Warehouse> Warehouses { get; set; }
    }

}
