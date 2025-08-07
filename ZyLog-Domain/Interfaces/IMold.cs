using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IMold
    {
        Task<object> GetMoldMasterListDetails(ParameterParams parameterParams);
        void AddMoldMaster(MoldDto moldDto);
        Task<Mold> GetMoldMasterById(int id);
        Task<MoldDto> GetMoldById(int id);
        Task<bool> SaveAllAsync();
        void DeleteMoldMaster(Mold moldMaster);
        void UpdateMoldMaster(Mold mold);
    }
} 