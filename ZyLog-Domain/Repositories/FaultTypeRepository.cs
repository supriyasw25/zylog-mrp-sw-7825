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
    public class FaultTypeRepository : IFaultType
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public FaultTypeRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<object> GetFaultTypeMasterListDetails(ParameterParams parameterParams)
        {
            var query = from f in _context.FaultType
                        where f.IsActive == true
                        orderby f.FaultId descending
                        select new FaultTypeDto
                        {
                            FaultId = f.FaultId,
                            FaultTypeName = f.FaultTypeName,
                            FaultTypeDescription = f.FaultTypeDescription,
                            IsActive = f.IsActive
                        };
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.FaultTypeName.ToLower().Contains(search) || x.FaultTypeDescription.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                return await query.AsNoTracking().ToListAsync();
            }
            return await PagedList<FaultTypeDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }
        public void AddFaultTypeMaster(FaultTypeDto faultTypeDto)
        {
            var faultType = _mapper.Map<FaultType>(faultTypeDto);
            faultType.IsActive = true;
            _context.FaultType.Add(faultType);
        }
        public async Task<bool> FaulTypeExistsAsync(string FaultTypeName)
        {
            return await _context.FaultType.AnyAsync(c => c.FaultTypeName.ToLower() == FaultTypeName.ToLower());
        }
        public void DeleteFaultTypeMaster(FaultType faultTypeMaster)
        {
            faultTypeMaster.IsActive = false;
            _context.Entry(faultTypeMaster).State = EntityState.Modified;
        }
        public async Task<FaultType> GetFaultTypeMasterById(int id)
        {
            return await _context.FaultType.SingleOrDefaultAsync(x => x.FaultId == id && x.IsActive == true);
        }
        public async Task<FaultTypeDto> GetFaultTypeById(int id)
        {
            return await _context.FaultType
                .Where(f => f.FaultId == id && f.IsActive == true)
                .Select(f => new FaultTypeDto
                {
                    FaultId = f.FaultId,
                    FaultTypeName = f.FaultTypeName,
                    FaultTypeDescription = f.FaultTypeDescription,
                    IsActive = f.IsActive
                })
                .SingleOrDefaultAsync();
        }
        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdateFaultTypeMaster(FaultType faultType)
        {
            _context.Entry(faultType).State = EntityState.Modified;
        } 
    }
} 