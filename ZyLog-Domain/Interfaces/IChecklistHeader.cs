using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IChecklistHeader
    {
        Task<object> GetChecklistHeaderListDetails(ParameterParams parameterParams);
        void AddChecklistHeader(QualityChecklistHeaderDto checklistHeaderDto);
        Task<QualityChecklistHeader> GetChecklistHeaderById(int id);
        Task<QualityChecklistHeaderDto> GetChecklistHeaderDtoById(int id);
        Task<bool> SaveAllAsync();
        void DeleteChecklistHeader(QualityChecklistHeader checklistHeader);
        void UpdateChecklistHeader(QualityChecklistHeader checklistHeader);
    }
} 