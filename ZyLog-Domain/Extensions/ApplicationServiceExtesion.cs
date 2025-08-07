using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Mapper;
using Zylog_Domain.Repositories;
using Zylog_Domain.Services;


namespace Zylog_Domain.Extensions
{
    public static class ApplicationServiceExtensions
    {
        public static IServiceCollection AddApplicationServices(this IServiceCollection services, IConfiguration config)
        {
            services.AddScoped<ITokenService, TokenService>();
            services.AddAutoMapper(AppDomain.CurrentDomain.GetAssemblies());
            services.AddScoped<ICompany, CompanyRepository>();
            services.AddScoped<IMenuRepository, MenuRepository>();
            services.AddScoped<IRoleAccessRepository, RoleAccessRepository>();
            services.AddScoped<IBranch, BranchRepository>();
            services.AddScoped<ICurrentUserService, CurrentUserService>();
            services.AddScoped<IBranchLocation, BranchLocationRepository>();
            services.AddScoped<IUserRepository, UserRepository>();
            services.AddScoped<IPallet, PalletRepository>();
            services.AddScoped<IMold, MoldRepository>();
            services.AddScoped<IFaultType, FaultTypeRepository>();
            services.AddScoped<IMachine, MachineRepository>();
            services.AddScoped<ILocation, LocationRepository>();
            services.AddScoped<IWarehouse, WarehouseRepository>();
            services.AddScoped<IAlarm, AlarmRepository>();
            services.AddScoped<IStageCycleTime, StageCycleTimeRepository>();
            services.AddScoped<IPackingConsumable, PackingConsumableRepository>();
            services.AddScoped<IMarking, MarkingRepository>();
            services.AddScoped<IReason, ReasonRepository>();
            services.AddScoped<IShift, ShiftRepository>();
            services.AddScoped<IDispatchLocation, DispatchLocationRepository>();
            services.AddScoped<IItem, ItemRepository>();
            services.AddScoped<IBOM, BOMRepository>();
            services.AddScoped<IStandardNesting, StandardNestingRepository>();
            services.AddScoped<IChecklistHeader, ChecklistHeaderRepository>();
            services.AddScoped<IItemLocation, ItemLocationRepository>();
            services.AddScoped<IPMChecklistHeader, PMChecklistHeaderRepository>();
            return services;

        }
    }
}