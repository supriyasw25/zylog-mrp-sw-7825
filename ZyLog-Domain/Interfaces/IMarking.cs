using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IMarking
    {
        Task<object> GetMarkingMasterListDetails(ParameterParams parameterParams);
        void AddMarkingMaster(MarkingDto markingDto);
        Task<Marking> GetMarkingMasterById(int id);
        Task<MarkingDto> GetMarkingById(int id);
        Task<bool> SaveAllAsync();
        void DeleteMarkingMaster(Marking markingMaster);
        void UpdateMarkingMaster(Marking marking);
        Task<List<MarkingDto>> GetMarkingDropdown(string? markingName);
    }
} 