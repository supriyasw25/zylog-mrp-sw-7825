using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Model.Masters;

namespace Zylog_Domain.Interfaces
{
    public interface IGateEntryEmptyVehiclePickup : IDisposable
    {
        Task<object> GetGateEntryEmptyVehiclePickupListDetails(ParameterParams parameterParams);
        Task<GateEntryEmptyVehiclePickupDto> GetGateEntryEmptyVehiclePickupById(int id);
        Task<GateEntryEmptyVehiclePickup> GetGateEntryEmptyVehiclePickupMasterById(int id);
        void AddGateEntryEmptyVehiclePickup(GateEntryEmptyVehiclePickupDto gateEntryDto);
        void UpdateGateEntryEmptyVehiclePickup(GateEntryEmptyVehiclePickup gateEntry);
        void DeleteGateEntryEmptyVehiclePickup(GateEntryEmptyVehiclePickup gateEntry);
        Task<bool> GatePassNoExistsAsync(string gatePassNo);
        Task<bool> SaveAllAsync();
    }
}
