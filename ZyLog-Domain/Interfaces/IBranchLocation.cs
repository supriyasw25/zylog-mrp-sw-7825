using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IBranchLocation
    {
        Task<object> GetBranchLocationMasterListDetails(ParameterParams parameterParams);
        void AddBranchLocationMaster(BranchLocationDto branchLocationDto);
        Task<BranchLocation> GetBranchLocationMasterById(int id);
        Task<BranchLocationDto> GetBranchLocationById(int id);
        Task<bool> SaveAllAsync();
        void DeleteBranchLocationMaster(BranchLocation branchLocationMaster);
        void UpdateBranchLocationMaster(BranchLocation branchLocation);
    }
} 