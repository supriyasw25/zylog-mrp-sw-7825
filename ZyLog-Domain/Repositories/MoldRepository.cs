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
    public class MoldRepository : IMold
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public MoldRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<object> GetMoldMasterListDetails(ParameterParams parameterParams)
        {
            var query = from m in _context.Mold
                        where m.IsActive == true
                        orderby m.MoldId descending
                        select new MoldDto
                        {
                            MoldId = m.MoldId,
                            MoldNumber = m.MoldNumber,
                            MoldName = m.MoldName,
                            Description = m.Description,
                            IsActive = m.IsActive
                        };
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.MoldNumber.ToLower().Contains(search) || x.MoldName.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                return await query.AsNoTracking().ToListAsync();
            }
            return await PagedList<MoldDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }
        public void AddMoldMaster(MoldDto moldDto)
        {
            var mold = _mapper.Map<Mold>(moldDto);
            mold.IsActive = true;
            _context.Mold.Add(mold);
        }
        public void DeleteMoldMaster(Mold moldMaster)
        {
            moldMaster.IsActive = false;
            _context.Entry(moldMaster).State = EntityState.Modified;
        }
        public async Task<Mold> GetMoldMasterById(int id)
        {
            return await _context.Mold.SingleOrDefaultAsync(x => x.MoldId == id && x.IsActive == true);
        }
        public async Task<MoldDto> GetMoldById(int id)
        {
            return await _context.Mold
                .Where(m => m.MoldId == id && m.IsActive == true)
                .Select(m => new MoldDto
                {
                    MoldId = m.MoldId,
                    MoldNumber = m.MoldNumber,
                    MoldName = m.MoldName,
                    Description = m.Description,
                    IsActive = m.IsActive
                })
                .SingleOrDefaultAsync();
        }
        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdateMoldMaster(Mold mold)
        {
            _context.Entry(mold).State = EntityState.Modified;
        }
    }
} 