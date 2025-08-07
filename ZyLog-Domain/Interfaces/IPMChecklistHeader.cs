using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IPMChecklistHeader
    {
        Task<object> GetPMChecklistHeaderListDetails(ParameterParams parameterParams);
        void AddPMChecklistHeader(PMChecklistHeaderDto pmChecklistHeaderDto);
        Task<PMChecklistHeader> GetPMChecklistHeaderById(int id);
        Task<PMChecklistHeaderDto> GetPMChecklistHeaderDtoById(int id);
        Task<bool> SaveAllAsync();
        void DeletePMChecklistHeader(PMChecklistHeader pmChecklistHeader);
        void UpdatePMChecklistHeader(PMChecklistHeader pmChecklistHeader);
    }
} 