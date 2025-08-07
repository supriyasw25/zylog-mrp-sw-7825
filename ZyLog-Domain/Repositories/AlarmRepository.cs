using Zylog_Domain.Data;
using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Model.Masters;
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Zylog_Domain.Repositories
{
    public class AlarmRepository : IAlarm
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public AlarmRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        
        public async Task<object> GetAlarmMasterListDetails(ParameterParams parameterParams)
        {
            var query = from a in _context.Set<Alarm>()
                        where a.IsActive == true
                        orderby a.AlarmId descending
                        select new AlarmDto
                        {
                            AlarmId = a.AlarmId,
                            AlarmName = a.AlarmName,
                            ParameterName = a.ParameterName,
                            Min = a.Min,
                            Max = a.Max,
                            MachineId = a.MachineId,
                            MachineName = a.Machine.MachineName,
                            IsActive = a.IsActive
                        };
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.AlarmName.ToLower().Contains(search) || x.ParameterName.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                return await query.AsNoTracking().ToListAsync();
            }
            return await PagedList<AlarmDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }
        public void AddAlarmMaster(AlarmDto alarmDto)
        {
            var alarm = _mapper.Map<Alarm>(alarmDto);
            alarm.IsActive = true;
            _context.Set<Alarm>().Add(alarm);
        }
        //public void DeleteAlarmMaster(Alarm alarmMaster)
        //{
        //    alarmMaster.IsActive = false;
        //    _context.Entry(alarmMaster).State = EntityState.Modified;
        //}
        public async Task<Alarm?> GetAlarmMasterById(int id)
{
    var result = await (from alarm in _context.Alarm
                        join machine in _context.Machine
                        on alarm.MachineId equals machine.MachineId
                        where alarm.AlarmId == id && alarm.IsActive
                        select new Alarm
                        {
                            AlarmId = alarm.AlarmId,
                            AlarmName = alarm.AlarmName,
                            MachineId = alarm.MachineId,
                            IsActive = alarm.IsActive,
                            ParameterName = alarm.ParameterName,
                            // You can manually map machine fields if needed
                            Machine = new Machine
                            {
                                MachineId = machine.MachineId,
                                MachineName = machine.MachineName
                            }
                        }).FirstOrDefaultAsync();
 
    return result;
} 

        public async Task<AlarmDto> GetAlarmById(int id)
        {
            return await (from a in _context.Alarm
                          join m in _context.Machine on a.MachineId equals m.MachineId
                          where a.AlarmId == id && a.IsActive == true
                          select new AlarmDto
                          {
                              AlarmId = a.AlarmId,
                              AlarmName = a.AlarmName,
                              ParameterName = a.ParameterName,
                              Min = a.Min,
                              Max = a.Max,
                              MachineId = a.MachineId,
                              MachineName = m.MachineName,
                              IsActive = a.IsActive
                          }).SingleOrDefaultAsync();
        }

        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdateAlarmMaster(Alarm alarm)
        {
            _context.Entry(alarm).State = EntityState.Modified;
        }

        public async Task<bool> DeleteAlarmByIdAsync(int id)
        {
            var alarm = await _context.Alarm.FirstOrDefaultAsync(x => x.AlarmId == id && x.IsActive);

            if (alarm == null)
                return false;

            alarm.IsActive = false;

            _context.Alarm.Update(alarm);
            await _context.SaveChangesAsync();

            return true;
        }

    }
} 