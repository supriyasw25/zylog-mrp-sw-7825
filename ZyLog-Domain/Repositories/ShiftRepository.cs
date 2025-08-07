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
    public class ShiftRepository : IShift
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public ShiftRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<object> GetShiftMasterListDetails(ParameterParams parameterParams)
        {
            var query = from s in _context.Shift
                        where s.IsActive == true
                        orderby s.ShiftId descending
                        select new ShiftDto
                        {
                            ShiftId = s.ShiftId,
                            ShiftName = s.ShiftName,
                            ShiftFrom = s.ShiftFrom,
                            ShiftTo = s.ShiftTo,
                            IsActive = s.IsActive
                        };
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.ShiftName.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                return await query.AsNoTracking().ToListAsync();
            }
            return await PagedList<ShiftDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }
        public void AddShiftMaster(ShiftDto shiftDto)
        {
            var shift = _mapper.Map<Shift>(shiftDto);
            shift.IsActive = true;
            _context.Shift.Add(shift);
        }
        public void DeleteShiftMaster(Shift shiftMaster)
        {
            shiftMaster.IsActive = false;
            _context.Entry(shiftMaster).State = EntityState.Modified;
        }
        public async Task<Shift> GetShiftMasterById(int id)
        {
            return await _context.Shift.SingleOrDefaultAsync(x => x.ShiftId == id && x.IsActive == true);
        }
        public async Task<ShiftDto> GetShiftById(int id)
        {
            return await _context.Shift
                .Where(s => s.ShiftId == id && s.IsActive == true)
                .Select(s => new ShiftDto
                {
                    ShiftId = s.ShiftId,
                    ShiftName = s.ShiftName,
                    ShiftFrom = s.ShiftFrom,
                    ShiftTo = s.ShiftTo,
                    IsActive = s.IsActive
                })
                .SingleOrDefaultAsync();
        }
        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdateShiftMaster(Shift shift)
        {
            _context.Entry(shift).State = EntityState.Modified;
        }
    }
} 