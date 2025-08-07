using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface ILocation
    {
        Task<object> GetLocationMasterListDetails(ParameterParams parameterParams);
        void AddLocationMaster(LocationDto locationDto);
        Task<Location> GetLocationMasterById(int id);
      
        Task<bool> SaveAllAsync();
        void DeleteLocationMaster(Location locationMaster);
        void UpdateLocationMaster(Location location);
    }
} 