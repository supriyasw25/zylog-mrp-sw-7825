using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Model.Masters;

namespace Zylog_Domain.Interfaces
{
    public interface IGateEntryMatInward : IDisposable
    {
        Task<object> GetGateEntryMatInwardListDetails(ParameterParams parameterParams);
        Task<GateEntryMatInwardWithItemsDto> GetGateEntryMatInwardById(int id);
        Task<GateEntryMatInward> GetGateEntryMatInwardMasterById(int id);
        void AddGateEntryMatInward(GateEntryMatInwardWithItemsDto gateEntryDto);
        void UpdateGateEntryMatInward(GateEntryMatInward gateEntry);
        void DeleteGateEntryMatInward(GateEntryMatInward gateEntry);
        Task<bool> DocumentNoExistsAsync(string documentNo);
        Task<bool> SaveAllAsync();
    }
}
