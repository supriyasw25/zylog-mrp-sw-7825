
namespace Zylog_Domain.Helpers
{
    public class ParameterParams : PaginationParams
    {
        public string? searchPagination { get; set; }
        public int UserId { get; set; } 
        public bool Isexceldownload { get; set; }

    }
}
