namespace Zylog_Domain.Dtos
{
    public class CompanyDto
    {
        public int CompanyId { get; set; }
        public string CompanyName { get; set; }
        public string Address { get; set; }
        public string CountryRegion { get; set; }
        public string PrintingHeader { get; set; }
        public string TelephoneNumber1 { get; set; }
        public bool IsActive { get; set; }
    }
} 