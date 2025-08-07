using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Zylog_Domain.Entities;

namespace Zylog_Domain.Model.Masters
{
    public class Warehouse :AuditableEntities
    {
        [Key]
        public int WarehouseId { get; set; } 
        public string WarehouseCode { get; set; } 
        public string WarehouseName { get; set; } 
        public string Street { get; set; } 
        public string Block { get; set; } 
        public string ZipCode { get; set; } 
        public string City { get; set; } 
        public string? County { get; set; }
        [Column("Country/Region")]
        public string Country_Region { get; set; } 
        public string State { get; set; } 
        public int Location { get; set; } 
        public int BusinessPlaceID { get; set; } 
        public string? WHSMapping { get; set; } 
        public bool IsActive { get; set; }

        [ForeignKey("BusinessPlaceID")]
        public Branch Branch { get; set; }
        [ForeignKey("Location")]
        public Location LocationMaster { get; set; }

    } 
}
