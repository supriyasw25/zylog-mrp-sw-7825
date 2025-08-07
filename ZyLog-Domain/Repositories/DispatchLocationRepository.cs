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
    public class DispatchLocationRepository : IDispatchLocation
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public DispatchLocationRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<List<DispatchLocationDto>> GetDispatchLocationDropdown(int dispatchLocationId, string? dispatchLocationName)
        {
            var query = _context.Set<DispatchLocation>().Where(x => x.IsActive == true).AsQueryable();
            if (!string.IsNullOrEmpty(dispatchLocationName))
            {
                string searchTerm = dispatchLocationName.ToLower();
                query = query.Where(x => x.DispatchLoCationName.ToLower().Contains(searchTerm));
            }
            var result = await query
                .Select(c => new DispatchLocationDto
                {
                    DispatchLocationId = c.DispatchLocationId,
                    DispatchLoCationName = c.DispatchLoCationName
                })
                .Take(20)
                .ToListAsync();
            return result;
        }

        public async Task<object> GetDispatchLocationMasterListDetails(ParameterParams parameterParams)
        {
            var query = from d in _context.Set<DispatchLocation>()
                        where d.IsActive == true
                        orderby d.DispatchLocationId descending
                        select new DispatchLocationDto
                        {
                            DispatchLocationId = d.DispatchLocationId,
                            DispatchLoCationName = d.DispatchLoCationName,
                            DispatchlocationType = d.DispatchlocationType,
                            IsActive = d.IsActive
                        };
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.DispatchLoCationName.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                return await query.AsNoTracking().ToListAsync();
            }
            return await PagedList<DispatchLocationDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }

        public void AddDispatchLocationMaster(DispatchLocationDto dispatchLocationDto)
        {
            var entity = _mapper.Map<DispatchLocation>(dispatchLocationDto);
            _context.Set<DispatchLocation>().Add(entity);
        }

        public void DeleteDispatchLocationMaster(DispatchLocation dispatchLocationMaster)
        {
            dispatchLocationMaster.IsActive = false;
            _context.Entry(dispatchLocationMaster).State = EntityState.Modified;
        }

        public async Task<DispatchLocation> GetDispatchLocationMasterById(int id)
        {
            return await _context.DispatchLocation.FirstOrDefaultAsync(x => x.DispatchLocationId == id && x.IsActive == true);
        }

        public async Task<DispatchLocationDto> GetDispatchLocationById(int id)
        {
            return await _context.Set<DispatchLocation>()
                .Where(d => d.DispatchLocationId == id && d.IsActive == true)
                .Select(d => new DispatchLocationDto
                {
                    DispatchLocationId = d.DispatchLocationId,
                    DispatchLoCationName = d.DispatchLoCationName,
                    DispatchlocationType = d.DispatchlocationType,
                    IsActive = d.IsActive
                })
                .SingleOrDefaultAsync();
        }

        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }

        public void UpdateDispatchLocationMaster(DispatchLocation dispatchLocation)
        {
            _context.Entry(dispatchLocation).State = EntityState.Modified;
        }
    }
} 