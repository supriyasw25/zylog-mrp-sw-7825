using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IItemLocation
    {
        Task<object> GetItemLocationMasterListDetails(ParameterParams parameterParams);
        void AddItemLocationMaster(ItemLocationDto itemLocationDto);
        Task<ItemLocation> GetItemLocationMasterById(int id);
        Task<ItemLocationDto> GetItemLocationById(int id);
        Task<bool> SaveAllAsync();
        void DeleteItemLocationMaster(ItemLocation itemLocationMaster);
        void UpdateItemLocationMaster(ItemLocation itemLocation);
        // Add dropdown or other methods as needed
    }
} 