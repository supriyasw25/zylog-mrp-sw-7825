using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IDispatchLocation
    {
        Task<object> GetDispatchLocationMasterListDetails(ParameterParams parameterParams);
        void AddDispatchLocationMaster(DispatchLocationDto dispatchLocationDto);
        Task<DispatchLocation> GetDispatchLocationMasterById(int id);
        Task<DispatchLocationDto> GetDispatchLocationById(int id);
        Task<bool> SaveAllAsync();
        void DeleteDispatchLocationMaster(DispatchLocation dispatchLocationMaster);
        void UpdateDispatchLocationMaster(DispatchLocation dispatchLocation);
        Task<List<DispatchLocationDto>> GetDispatchLocationDropdown(int dispatchLocationId, string? dispatchLocationName);
    }
} 