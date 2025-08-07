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
    public class ReasonRepository : IReason
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public ReasonRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<object> GetReasonMasterListDetails(ParameterParams parameterParams)
        {
            var query = from r in _context.Reason
                        where r.IsActive == true
                        orderby r.ReasonId descending
                        select new ReasonDto
                        {
                            ReasonId = r.ReasonId,
                            ReasonName = r.ReasonName,
                            ReasonDescription = r.ReasonDescription,
                            IsActive = r.IsActive
                        };
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.ReasonName.ToLower().Contains(search) || x.ReasonDescription.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                return await query.AsNoTracking().ToListAsync();
            }
            return await PagedList<ReasonDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }
        public void AddReasonMaster(ReasonDto reasonDto)
        {
            var reason = _mapper.Map<Reason>(reasonDto);
            reason.IsActive = true;
            _context.Reason.Add(reason);
        }
        public void DeleteReasonMaster(Reason reasonMaster)
        {
            reasonMaster.IsActive = false;
            _context.Entry(reasonMaster).State = EntityState.Modified;
        }
        public async Task<Reason> GetReasonMasterById(int id)
        {
            return await _context.Reason.SingleOrDefaultAsync(x => x.ReasonId == id && x.IsActive == true);
        }
        public async Task<ReasonDto> GetReasonById(int id)
        {
            return await _context.Reason
                .Where(r => r.ReasonId == id && r.IsActive == true)
                .Select(r => new ReasonDto
                {
                    ReasonId = r.ReasonId,
                    ReasonName = r.ReasonName,
                    ReasonDescription = r.ReasonDescription,
                    IsActive = r.IsActive
                })
                .SingleOrDefaultAsync();
        }
        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdateReasonMaster(Reason reason)
        {
            _context.Entry(reason).State = EntityState.Modified;
        }
    }
} 