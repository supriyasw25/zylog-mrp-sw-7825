using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IReason
    {
        Task<object> GetReasonMasterListDetails(ParameterParams parameterParams);
        void AddReasonMaster(ReasonDto reasonDto);
        Task<Reason> GetReasonMasterById(int id);
        Task<ReasonDto> GetReasonById(int id);
        Task<bool> SaveAllAsync();
        void DeleteReasonMaster(Reason reasonMaster);
        void UpdateReasonMaster(Reason reason);
    }
} 