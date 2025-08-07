using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IWarehouse
    {
        Task<object> GetWarehouseMasterListDetails(ParameterParams parameterParams);
        void AddWarehouseMaster(WarehouseDto warehouseDto);
        Task<Warehouse> GetWarehouseMasterById(int id);
        Task<WarehouseDto> GetWarehouseById(int id);
        Task<bool> SaveAllAsync();
        void DeleteWarehouseMaster(Warehouse warehouseMaster);
        void UpdateWarehouseMaster(Warehouse warehouse);
    }
} 