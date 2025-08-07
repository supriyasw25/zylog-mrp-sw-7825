using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IItem
    {
        Task<object> GetItemMasterListDetails(ParameterParams parameterParams);
        void AddItemMaster(ItemDto itemDto);
        Task<Item> GetItemMasterById(int id);
        Task<ItemDto> GetItemById(int id);
        Task<bool> SaveAllAsync();
        void DeleteItemMaster(Item itemMaster);
        void UpdateItemMaster(Item item);
        Task<List<ItemBatchMapping>> GetPreviewByBatchAsync(string batchNumber);
        Task<(int totalCount, int validCount, int errorCount)> ValidateBatchAsync(string batchNumber);
        Task<byte[]> ExportBatchAsync(string batchNumber);
        Task<bool> DeleteBatchAsync(string batchNumber);
        Task<bool> ProcessBatchAsync(string batchNumber, int userId);
        Task<bool> DeleteItemBatchByIdAsync(int itemBatchId);
    }
} 