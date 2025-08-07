using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IFaultType
    {
        Task<object> GetFaultTypeMasterListDetails(ParameterParams parameterParams);
        void AddFaultTypeMaster(FaultTypeDto faultTypeDto);
        Task<bool> FaulTypeExistsAsync(string Name);
        Task<FaultType> GetFaultTypeMasterById(int id);
        Task<FaultTypeDto> GetFaultTypeById(int id);
        Task<bool> SaveAllAsync();
        void DeleteFaultTypeMaster(FaultType faultTypeMaster);
        void UpdateFaultTypeMaster(FaultType faultType);
    }
} 