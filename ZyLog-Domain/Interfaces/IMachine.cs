using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IMachine
    {
        Task<object> GetMachineMasterListDetails(ParameterParams parameterParams);
        void AddMachineMaster(MachineDto machineDto);
        Task<Machine> GetMachineMasterById(int id);
        Task<MachineDto> GetMachineById(int id);
        Task<bool> SaveAllAsync();
        void DeleteMachineMaster(Machine machineMaster);
        void UpdateMachineMaster(Machine machine);
        Task<bool> MachineNameExistsAsync(string machineName);
        //Task<IEnumerable<object>> GetMachineDropdown(int machineId, string? machineName);

    }
} 