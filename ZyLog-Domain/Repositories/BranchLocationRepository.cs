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
    public class BranchLocationRepository : IBranchLocation
    {
        private bool isDisposed;
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public BranchLocationRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<object> GetBranchLocationMasterListDetails(ParameterParams parameterParams)
        {
            var query = from b in _context.BranchLocation 
                        join c in _context.Company on b.CompanyId equals c.CompanyId
                        join br in _context.Branch on b.BrId equals br.BrId
                        where b.IsActive == true
                        orderby b.BranchLocationId descending
                        select new BranchLocationDto
                        {
                            BranchLocationId = b.BranchLocationId,
                            CompanyId = b.CompanyId,
                            BrId = b.BrId,
                            BranchLocationName = b.BranchLocationName,
                            CompanyName = c.CompanyName,
                            BranchName = br.BranchName,
                            LocationDescription = b.LocationDescription,
                            IsActive = b.IsActive
                        };
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.BranchLocationName.ToLower().Contains(search) ||
                                         x.LocationDescription.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                return await query.AsNoTracking().ToListAsync();
            }
            return await PagedList<BranchLocationDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }
        public void AddBranchLocationMaster(BranchLocationDto branchLocationDto)
        {
            var entity = _mapper.Map<BranchLocation>(branchLocationDto);
            
            _context.Set<BranchLocation>().Add(entity);
        }
        public void DeleteBranchLocationMaster(BranchLocation branchLocationMaster)
        {
            branchLocationMaster.IsActive = false;
            _context.Entry(branchLocationMaster).State = EntityState.Modified;
        }
        public async Task<BranchLocation> GetBranchLocationMasterById(int id)
        {
            return await _context.Set<BranchLocation>()
                .SingleOrDefaultAsync(x => x.BranchLocationId == id && x.IsActive == true);
        }
        public async Task<BranchLocationDto> GetBranchLocationById(int id)
        {
            var result = await (from bl in _context.BranchLocation
                                join b in _context.Branch on bl.BrId equals b.BrId
                                join c in _context.Company on bl.CompanyId equals c.CompanyId
                                where bl.BranchLocationId == id && bl.IsActive == true
                                select new BranchLocationDto
                                {
                                    BranchLocationId = bl.BranchLocationId,
                                    CompanyId = bl.CompanyId,
                                    BrId = bl.BrId,
                                    BranchLocationName = bl.BranchLocationName,
                                    LocationDescription = bl.LocationDescription,
                                    IsActive = bl.IsActive,
                                    CompanyName = c.CompanyName,
                                    BranchName = b.BranchName
                                }).SingleOrDefaultAsync();

            return result;
        }

        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdateBranchLocationMaster(BranchLocation branchLocation)
        {
            _context.Entry(branchLocation).State = EntityState.Modified;
        }
    }
} 