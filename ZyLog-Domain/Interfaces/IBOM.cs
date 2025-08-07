using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IBOM
    {
        Task<object> GetBOMMasterListDetails(ParameterParams parameterParams);
        void AddBOMMaster(BOMDto bomDto);
        Task<BOM> GetBOMMasterById(int id);
        Task<BOMDto> GetBOMById(int id);
        Task<bool> SaveAllAsync();
        void DeleteBOMMaster(BOM bomMaster);
        void UpdateBOMMaster(BOM bom);
    }
} 