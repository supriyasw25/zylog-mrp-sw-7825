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
    public class StageCycleTimeRepository : IStageCycleTime
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public StageCycleTimeRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<List<StageCycleTimeDto>> GetStageCycleTimeDropdown(string? stageName)
        {
            var query = _context.Set<StageCycleTime>().Where(x => x.IsActive == true).AsQueryable();
            if (!string.IsNullOrEmpty(stageName))
            {
                string searchTerm = stageName.ToLower();
                query = query.Where(x => x.StageName.ToLower().Contains(searchTerm));
            }
            var result = await query
                .Select(s => new StageCycleTimeDto
                {
                    StageId = s.StageId,
                    StageName = s.StageName
                })
                .Take(20)
                .ToListAsync();
            return result;
        }
        public async Task<object> GetStageCycleTimeMasterListDetails(ParameterParams parameterParams)
        {
            var query = from s in _context.Set<StageCycleTime>()
                        where s.IsActive == true
                        orderby s.StageId descending
                        select new StageCycleTimeDto
                        {
                            StageId = s.StageId,
                            StageName = s.StageName,
                            StageDescription = s.StageDescription,
                            CycleTime = s.CycleTime,
                            IsActive = s.IsActive
                        };
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.StageName.ToLower().Contains(search) || x.StageDescription.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                return await query.AsNoTracking().ToListAsync();
            }
            return await PagedList<StageCycleTimeDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }
        public void AddStageCycleTimeMaster(StageCycleTimeDto stageCycleTimeDto)
        {
            var entity = _mapper.Map<StageCycleTime>(stageCycleTimeDto);
            entity.IsActive = true;
            _context.Set<StageCycleTime>().Add(entity);
        }
        public void DeleteStageCycleTimeMaster(StageCycleTime stageCycleTimeMaster)
        {
            stageCycleTimeMaster.IsActive = false;
            _context.Entry(stageCycleTimeMaster).State = EntityState.Modified;
        }
        public async Task<StageCycleTime> GetStageCycleTimeMasterById(int id)
        {
            return await _context.Set<StageCycleTime>().SingleOrDefaultAsync(x => x.StageId == id && x.IsActive == true);
        }
        public async Task<StageCycleTimeDto> GetStageCycleTimeById(int id)
        {
            return await _context.Set<StageCycleTime>()
                .Where(s => s.StageId == id && s.IsActive == true)
                .Select(s => new StageCycleTimeDto
                {
                    StageId = s.StageId,
                    StageName = s.StageName,
                    StageDescription = s.StageDescription,
                    CycleTime = s.CycleTime,
                    IsActive = s.IsActive
                })
                .SingleOrDefaultAsync();
        }
        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdateStageCycleTimeMaster(StageCycleTime stageCycleTime)
        {
            _context.Entry(stageCycleTime).State = EntityState.Modified;
        }
    }
} 