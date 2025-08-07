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
    public class PalletRepository : IPallet
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public PalletRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<object> GetPalletMasterListDetails(ParameterParams parameterParams)
        {
            var query = from p in _context.Pallet
                        where p.IsActive == true
                        orderby p.PalletId descending
                        select new PalletDto
                        {
                            PalletId = p.PalletId,
                            PalletNumber = p.PalletNumber,
                            PalletName = p.PalletName,
                            Status = p.Status,
                            IsActive = p.IsActive
                        };
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.PalletNumber.ToLower().Contains(search) || x.PalletName.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                return await query.AsNoTracking().ToListAsync();
            }
            return await PagedList<PalletDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }
        public void AddPalletMaster(PalletDto palletDto)
        {
            var pallet = _mapper.Map<Pallet>(palletDto);
            pallet.IsActive = true;
            _context.Pallet.Add(pallet);
        }
        public void DeletePalletMaster(Pallet palletMaster)
        {
            palletMaster.IsActive = false;
            _context.Entry(palletMaster).State = EntityState.Modified;
        }
        public async Task<Pallet> GetPalletMasterById(int id)
        {
            return await _context.Pallet.SingleOrDefaultAsync(x => x.PalletId == id && x.IsActive == true);
        }
        public async Task<PalletDto> GetPalletById(int id)
        {
            return await _context.Pallet
                .Where(p => p.PalletId == id && p.IsActive == true)
                .Select(p => new PalletDto
                {
                    PalletId = p.PalletId,
                    PalletNumber = p.PalletNumber,
                    PalletName = p.PalletName,
                    Status = p.Status,
                    IsActive = p.IsActive
                })
                .SingleOrDefaultAsync();
        }
        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdatePalletMaster(Pallet pallet)
        {
            _context.Entry(pallet).State = EntityState.Modified;
        }
    }
} 