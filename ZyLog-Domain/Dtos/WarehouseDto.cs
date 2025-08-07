namespace Zylog_Domain.Dtos
{
    public class WarehouseDto
    {
        public int WarehouseId { get; set; }
        public string WarehouseCode { get; set; }
        public string WarehouseName { get; set; }
        public string? LocationName { get; set; }
        public string? BranchName { get; set; }
        public string Street { get; set; }
        public string Block { get; set; }
        public string ZipCode { get; set; }
        public string City { get; set; }
        public string County { get; set; }
        public string Country_Region { get; set; }
        public string State { get; set; }
        public int Location { get; set; }
        public int BusinessPlaceID { get; set; }
        public string WHSMapping { get; set; }
        public bool IsActive { get; set; }
    }

    public class WarehouseDropdownDto
    {
        public int WarehouseId { get; set; }
        //public string WarehouseCode { get; set; }
        public string WarehouseName { get;set; }
    }
} 