using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IStageCycleTime
    {
        Task<object> GetStageCycleTimeMasterListDetails(ParameterParams parameterParams);
        void AddStageCycleTimeMaster(StageCycleTimeDto stageCycleTimeDto);
        Task<StageCycleTime> GetStageCycleTimeMasterById(int id);
        Task<StageCycleTimeDto> GetStageCycleTimeById(int id);
        Task<bool> SaveAllAsync();
        void DeleteStageCycleTimeMaster(StageCycleTime stageCycleTimeMaster);
        void UpdateStageCycleTimeMaster(StageCycleTime stageCycleTime);
        Task<List<StageCycleTimeDto>> GetStageCycleTimeDropdown(string? stageName);
    }
} 