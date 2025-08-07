using System.ComponentModel.DataAnnotations.Schema;

namespace Zylog_Domain.Dtos
{
    public class LocationDto
    {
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
        public bool IsActive { get; set; }
    }
} 