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
    public class PackingConsumableRepository : IPackingConsumable
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public PackingConsumableRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<List<PackingConsumableDto>> GetPackingConsumableDropdown(string? consumableName)
        {
            var query = _context.Set<PackingConsumable>().Where(x => x.IsActive == true).AsQueryable();
            if (!string.IsNullOrEmpty(consumableName))
            {
                string searchTerm = consumableName.ToLower();
                query = query.Where(x => x.ConsumableName.ToLower().Contains(searchTerm));
            }
            var result = await query
                .Select(s => new PackingConsumableDto
                {
                    ConsumbleId = s.ConsumbleId,
                    ConsumableName = s.ConsumableName
                })
                .Take(20)
                .ToListAsync();
            return result;
        }
        public async Task<object> GetPackingConsumableMasterListDetails(ParameterParams parameterParams)
        {
            var query = from s in _context.Set<PackingConsumable>()
                        where s.IsActive == true
                        orderby s.ConsumbleId descending
                        select new PackingConsumableDto
                        {
                            ConsumbleId = s.ConsumbleId,
                            ConsumableNumber = s.ConsumableNumber,
                            ConsumableName = s.ConsumableName,
                            UnitofMeasure = s.UnitofMeasure,
                            PerUnitPrice = s.PerUnitPrice,
                            IsActive = s.IsActive
                        };
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.ConsumableName.ToLower().Contains(search) || x.ConsumableNumber.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                return await query.AsNoTracking().ToListAsync();
            }
            return await PagedList<PackingConsumableDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }
        public void AddPackingConsumableMaster(PackingConsumableDto packingConsumableDto)
        {
            var entity = _mapper.Map<PackingConsumable>(packingConsumableDto);
            entity.IsActive = true;
            _context.Set<PackingConsumable>().Add(entity);
        }
        public void DeletePackingConsumableMaster(PackingConsumable packingConsumableMaster)
        {
            packingConsumableMaster.IsActive = false;
            _context.Entry(packingConsumableMaster).State = EntityState.Modified;
        }
        public async Task<PackingConsumable> GetPackingConsumableMasterById(int id)
        {
            return await _context.Set<PackingConsumable>().SingleOrDefaultAsync(x => x.ConsumbleId == id && x.IsActive == true);
        }
        public async Task<PackingConsumableDto> GetPackingConsumableById(int id)
        {
            return await _context.Set<PackingConsumable>()
                .Where(s => s.ConsumbleId == id && s.IsActive == true)
                .Select(s => new PackingConsumableDto
                {
                    ConsumbleId = s.ConsumbleId,
                    ConsumableNumber = s.ConsumableNumber,
                    ConsumableName = s.ConsumableName,
                    UnitofMeasure = s.UnitofMeasure,
                    PerUnitPrice = s.PerUnitPrice,
                    IsActive = s.IsActive
                })
                .SingleOrDefaultAsync();
        }
        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdatePackingConsumableMaster(PackingConsumable packingConsumable)
        {
            _context.Entry(packingConsumable).State = EntityState.Modified;
        }
    }
} 