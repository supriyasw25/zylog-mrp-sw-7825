using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IStandardNesting
    {
        Task<object> GetStandardNestingListDetails(ParameterParams parameterParams);
        void AddStandardNesting(StandardNestingDto standardNestingDto);
        Task<StandardNesting> GetStandardNestingById(int id);
        Task<StandardNestingDto> GetStandardNestingDtoById(int id);
        Task<bool> SaveAllAsync();
        void DeleteStandardNesting(StandardNesting standardNesting);
        void UpdateStandardNesting(StandardNesting standardNesting);
    }
} 