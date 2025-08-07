using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Model.GateEntry;
using Zylog_Domain.Model.Masters;

namespace Zylog_Domain.Interfaces
{
    public interface IGateEntryOutwardForGoods : IDisposable
    {
        Task<object> GetGateEntryOutwardForGoodsListDetails(ParameterParams parameterParams);
        Task<GateEntryOutwardForGoodsWithItemsDto> GetGateEntryOutwardForGoodsById(int id);
        Task<GateEntryOutwardForGoods> GetGateEntryOutwardForGoodsMasterById(int id);
        void AddGateEntryOutwardForGoods(GateEntryOutwardForGoodsWithItemsDto gateEntryDto);
        void UpdateGateEntryOutwardForGoods(GateEntryOutwardForGoods gateEntry);
        void DeleteGateEntryOutwardForGoods(GateEntryOutwardForGoods gateEntry);
        Task<bool> DocumentNoExistsAsync(string documentNo);
        Task<bool> SaveAllAsync();
    }
}
