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
using System;

namespace Zylog_Domain.Repositories
{
    public class MarkingRepository : IMarking
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public MarkingRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<List<MarkingDto>> GetMarkingDropdown(string? markingName)
        {
            var query = _context.Set<Marking>().Where(x => x.IsActive == true).AsQueryable();
            if (!string.IsNullOrEmpty(markingName))
            {
                string searchTerm = markingName.ToLower();
                query = query.Where(x => x.MarkingName.ToLower().Contains(searchTerm));
            }
            var result = await query
                .Select(s => new MarkingDto
                {
                    MarkingId = s.MarkingId,
                    MarkingName = s.MarkingName
                })
                .Take(20)
                .ToListAsync();
            return result;
        }
        public async Task<object> GetMarkingMasterListDetails(ParameterParams parameterParams)
        {
            var query = from s in _context.Set<Marking>()
                        where s.IsActive == true
                        orderby s.MarkingId descending
                        select new MarkingDto
                        {
                            MarkingId = s.MarkingId,
                            MarkingName = s.MarkingName,
                            MarkingType = s.MarkingType,
                            MarkingDescription = s.MarkingDescription,
                            FileName = s.FileName,
                            FilePath = s.FilePath,
                            Filetype = s.Filetype,
                            IsActive = s.IsActive,
                            CreatedBy = s.CreatedBy,
                            CreatedDate = s.CreatedDate,
                            UpdatedBy = s.UpdatedBy ?? 0,
                            UpdateDate = s.UpdatedDate ?? DateTime.MinValue
                        };
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.MarkingName.ToLower().Contains(search) || x.MarkingType.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                return await query.AsNoTracking().ToListAsync();
            }
            return await PagedList<MarkingDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }
        public void AddMarkingMaster(MarkingDto markingDto)
        {
            var entity = _mapper.Map<Marking>(markingDto);
            entity.IsActive = true;
            _context.Set<Marking>().Add(entity);
        }
        public void DeleteMarkingMaster(Marking markingMaster)
        {
            markingMaster.IsActive = false;
            _context.Entry(markingMaster).State = EntityState.Modified;
        }
        public async Task<Marking> GetMarkingMasterById(int id)
        {
            return await _context.Set<Marking>().SingleOrDefaultAsync(x => x.MarkingId == id && x.IsActive == true);
        }
        public async Task<MarkingDto> GetMarkingById(int id)
        {
            return await _context.Set<Marking>()
                .Where(s => s.MarkingId == id && s.IsActive == true)
                .Select(s => new MarkingDto
                {
                    MarkingId = s.MarkingId,
                    MarkingName = s.MarkingName,
                    MarkingType = s.MarkingType,
                    MarkingDescription = s.MarkingDescription,
                    FileName = s.FileName,
                    FilePath = s.FilePath,
                    Filetype = s.Filetype,
                    IsActive = s.IsActive,
                    CreatedBy = s.CreatedBy,
                    CreatedDate = s.CreatedDate,
                    UpdatedBy = s.UpdatedBy ?? 0,
                    UpdateDate = s.UpdatedDate ?? DateTime.MinValue
                })
                .SingleOrDefaultAsync();
        }
        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdateMarkingMaster(Marking marking)
        {
            _context.Entry(marking).State = EntityState.Modified;
        }
    }
} 