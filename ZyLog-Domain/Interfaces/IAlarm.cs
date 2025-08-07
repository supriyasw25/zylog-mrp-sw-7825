using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IAlarm
    {
        Task<object> GetAlarmMasterListDetails(ParameterParams parameterParams);
        void AddAlarmMaster(AlarmDto alarmDto);
        Task<Alarm> GetAlarmMasterById(int id);
        Task<AlarmDto> GetAlarmById(int id);
        Task<bool> SaveAllAsync();
        //void DeleteAlarmMaster(Alarm alarmMaster);
        void UpdateAlarmMaster(Alarm alarm);
        Task<bool> DeleteAlarmByIdAsync(int id);

    }
} 