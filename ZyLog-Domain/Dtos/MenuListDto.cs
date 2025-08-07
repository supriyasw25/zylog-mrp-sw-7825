namespace Zylog_Domain
{
    #nullable disable
    public class MenuListDto
    {
        public int MenusId { get; set; }
        public string MenuName { get; set; }
        public int? ParentId { get; set; } 
        public int? Level { get; set; }
        public int Sequence { get; set; }
        public string Icon { get; set; }
        public bool IsChild { get; set; }
        public string Route { get; set; }
        public string ImageIcon { get; set; }
        public string Flag { get; set; }
        public bool? IsImage { get; set; }
        public bool? IsRoute { get; set; }
        public bool? IsIcon { get; set; }
        public bool IsActive { get; set; }
        public string? ImageSrc { get; set; }
        public string? ImageName {get; set; }

    }
    public class UserAccessMenuList
    {
        public int MenusId { get; set; }
        public string MenuName { get; set; }
        public int? ParentId { get; set; }
        public int? Level { get; set; }
        public int Sequence { get; set; }
        public string Icon { get; set; }
        public bool IsChild { get; set; }
        public string Route { get; set; }
        public string ImageIcon { get; set; }
        public string Flag { get; set; }
        public bool? IsImage { get; set; }
        public bool? IsRoute { get; set; }
        public bool? IsIcon { get; set; }
        public bool IsActive { get; set; }
        public string? ImageSrc { get; set; }
        public string? ImageName { get; set; }
        public List<SecondLevelMenuDto> SecondLevelMenuList { get; set; }

    }
    public class SecondLevelMenuDto
    {
        public int MenusId { get; set; }
        public string MenuName { get; set; }
        public int? ParentId { get; set; }
        public int? Level { get; set; }
        public int Sequence { get; set; }
        public string Icon { get; set; }
        public bool IsChild { get; set; }
        public string Route { get; set; }
        public string ImageIcon { get; set; }
        public string Flag { get; set; }
        public bool? IsImage { get; set; }
        public bool? IsRoute { get; set; }
        public bool? IsIcon { get; set; }
        public bool IsActive { get; set; }
        public string? ImageSrc { get; set; }
        public string? ImageName { get; set; }

    }
}