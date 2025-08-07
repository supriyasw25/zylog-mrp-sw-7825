using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IPackingConsumable
    {
        Task<object> GetPackingConsumableMasterListDetails(ParameterParams parameterParams);
        void AddPackingConsumableMaster(PackingConsumableDto packingConsumableDto);
        Task<PackingConsumable> GetPackingConsumableMasterById(int id);
        Task<PackingConsumableDto> GetPackingConsumableById(int id);
        Task<bool> SaveAllAsync();
        void DeletePackingConsumableMaster(PackingConsumable packingConsumableMaster);
        void UpdatePackingConsumableMaster(PackingConsumable packingConsumable);
        Task<List<PackingConsumableDto>> GetPackingConsumableDropdown(string? consumableName);
    }
} 