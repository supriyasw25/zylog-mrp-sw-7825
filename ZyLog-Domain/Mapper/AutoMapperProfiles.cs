using AutoMapper;
using Zylog_Domain.Dtos;
using Zylog_Domain.Entities;
using Zylog_Domain.Model.GateEntry;
using Zylog_Domain.Model.Masters;

namespace Zylog_Domain.Mapper
{
    public class AutoMapperProfiles : Profile
    {
        public AutoMapperProfiles()
        {
            CreateMap<MenuListDto, MenuListDto>();
            CreateMap<MenuListDto, Menu>();
            CreateMap<Menu, MenuListDto>();
            CreateMap<AppUser, UserDto>();
            CreateMap<AddUserDto, AppUser>();
            CreateMap<AddUserRoleDto, AppUserRole>();
            CreateMap<AppUserRole, AddUserRoleDto>();
            CreateMap<Company, CompanyDto>().ReverseMap();
            CreateMap<Branch, BranchDto>().ReverseMap();
            CreateMap<BranchLocation, BranchLocationDto>().ReverseMap();
            CreateMap<Pallet, PalletDto>().ReverseMap();
            CreateMap<Mold, MoldDto>().ReverseMap();
            CreateMap<Machine, MachineDto>().ReverseMap();
            CreateMap<Shift, ShiftDto>().ReverseMap();
            CreateMap<FaultType, FaultTypeDto>().ReverseMap();
            CreateMap<Location, LocationDto>().ReverseMap();
            CreateMap<Warehouse, WarehouseDto>().ReverseMap();
            CreateMap<Alarm, AlarmDto>().ReverseMap();
            CreateMap<StageCycleTime, StageCycleTimeDto>().ReverseMap();
            CreateMap<PackingConsumable, PackingConsumableDto>().ReverseMap();
            CreateMap<Marking, MarkingDto>().ReverseMap();
            CreateMap<Reason, ReasonDto>().ReverseMap();
            CreateMap<Shift, ShiftDto>().ReverseMap();
            CreateMap<DispatchLocation, DispatchLocationDto>().ReverseMap();
            CreateMap<Item, ItemDto>().ReverseMap();
            CreateMap<BOM, BOMDto>().ReverseMap();
            CreateMap<StandardNesting, StandardNestingDto>().ReverseMap();
            CreateMap<QualityChecklistHeader, QualityChecklistHeaderDto>().ReverseMap();
            CreateMap<QualityChecklistLines, QualityChecklistLineDto>().ReverseMap();
            CreateMap<ItemLocation, ItemLocationDto>().ReverseMap();
            CreateMap<PMChecklistHeader, PMChecklistHeaderDto>().ReverseMap();
            CreateMap<PMChecklistLines, PMChecklistLineDto>().ReverseMap();
            CreateMap<GateEntryMatInward, GateEntryMatInwardDto>().ReverseMap();
            CreateMap<GateEntryMatInward, GateEntryMatInwardWithItemsDto>().ReverseMap();
            CreateMap<GateEntryMatInwardItem, GateEntryMatInwardItemDto>().ReverseMap();
            CreateMap<GateEntryEmptyVehiclePickup, GateEntryEmptyVehiclePickupDto>().ReverseMap();
            CreateMap<GateEntryOutwardForGoods, GateEntryOutwardForGoodsDto>().ReverseMap();
            CreateMap<GateEntryOutwardForGoods, GateEntryOutwardForGoodsWithItemsDto>().ReverseMap();
            CreateMap<GateEntryOutwardForGoodsItem, GateEntryOutwardForGoodsItemDto>().ReverseMap();
             
        }
    }
}
