using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IBranch
    {
        Task<object> GetBranchMasterListDetails(ParameterParams parameterParams);
        Task<bool> BranchNameExistsAsync(string BranchName);
        void AddBranchMaster(BranchDto branchDto);
        Task<Branch> GetBranchMasterById(int id);
        Task<BranchDto> GetBranchById(int id);
        Task<bool> SaveAllAsync();
        void DeleteBranchMaster(Branch branchMaster);
        void UpdateBranchMaster(Branch branch);
    }
} 