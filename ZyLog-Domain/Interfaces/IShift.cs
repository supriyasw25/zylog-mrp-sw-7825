using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IShift
    {
        Task<object> GetShiftMasterListDetails(ParameterParams parameterParams);
        void AddShiftMaster(ShiftDto shiftDto);
        Task<Shift> GetShiftMasterById(int id);
        Task<ShiftDto> GetShiftById(int id);
        Task<bool> SaveAllAsync();
        void DeleteShiftMaster(Shift shiftMaster);
        void UpdateShiftMaster(Shift shift);
    }
} 