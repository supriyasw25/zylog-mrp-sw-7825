using Zylog_Domain.Data;
using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Model.Masters;
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using System.Linq;
using System.Threading.Tasks;

namespace Zylog_Domain.Repositories
{
    public class MachineRepository : IMachine
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public MachineRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<bool> MachineNameExistsAsync(string machineName)
        {
            return await _context.Machine.AnyAsync(c => c.MachineName.ToLower() == machineName.ToLower());
        }
        public async Task<object> GetMachineMasterListDetails(ParameterParams parameterParams)
        {
            var query = from m in _context.Machine
                        where m.IsActive == true
                        orderby m.MachineId descending
                        select new MachineDto
                        {
                            MachineId = m.MachineId,
                            MachineName = m.MachineName,
                            SerialNumber = m.SerialNumber,
                            MachineModel = m.MachineModel,
                            Location = m.Location,
                            Specification = m.Specification,
                            IsActive = m.IsActive
                        };
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.MachineName.ToLower().Contains(search) || x.MachineModel.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                return await query.AsNoTracking().ToListAsync();
            }
            return await PagedList<MachineDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }
        public void AddMachineMaster(MachineDto machineDto)
        {
            var machine = _mapper.Map<Machine>(machineDto);
            machine.IsActive = true;
            _context.Machine.Add(machine);
        }
        public void DeleteMachineMaster(Machine machineMaster)
        {
            machineMaster.IsActive = false;
            _context.Entry(machineMaster).State = EntityState.Modified;
        }
        public async Task<Machine> GetMachineMasterById(int id)
        {
            return await _context.Machine.SingleOrDefaultAsync(x => x.MachineId == id && x.IsActive == true);
        }
        public async Task<MachineDto> GetMachineById(int id)
        {
            return await _context.Machine
                .Where(m => m.MachineId == id && m.IsActive == true)
                .Select(m => new MachineDto
                {
                    MachineId = m.MachineId,
                    MachineName = m.MachineName,
                    SerialNumber = m.SerialNumber,
                    MachineModel = m.MachineModel,
                    Location = m.Location,
                    Specification = m.Specification,
                    IsActive = m.IsActive
                })
                .SingleOrDefaultAsync();
        }
        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdateMachineMaster(Machine machine)
        {
            _context.Entry(machine).State = EntityState.Modified;
        }
    }
} 