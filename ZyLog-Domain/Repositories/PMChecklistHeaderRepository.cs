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
using ClosedXML.Excel;
using System.IO;

namespace Zylog_Domain.Repositories
{
    public class PMChecklistHeaderRepository : IPMChecklistHeader
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public PMChecklistHeaderRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<object> GetPMChecklistHeaderListDetails(ParameterParams parameterParams)
        {
            var query = _context.PMChecklistHeader
                .Include(h => h.PMChecklistLines)
                .Where(h => h.IsActive == true)
                .OrderByDescending(h => h.PMChecklistId)
                .Select(h => new PMChecklistHeaderDto
                {
                    PMChecklistId = h.PMChecklistId,
                    ChecklistNumber = h.ChecklistNumber,
                    IsActive = h.IsActive,
                    PMChecklistLines = h.PMChecklistLines.Where(l => l.IsActive).Select(l => new PMChecklistLineDto
                    {
                        PMChecklistlineId = l.PMChecklistlineId,
                        PMChecklistId = l.PMChecklistId,
                        Section = l.Section,
                        Header = l.Header,
                        Specifications = l.Specifications,
                        Description = l.Description,
                        RevisionNo = l.RevisionNo,
                        IsActive = l.IsActive,
                        WRF = l.WRF
                    }).ToList()
                });
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.ChecklistNumber.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                var data = await query.AsNoTracking().ToListAsync();
                using (var workbook = new XLWorkbook())
                {
                    var worksheet = workbook.Worksheets.Add("PMChecklistHeader List");
                    worksheet.Cell(1, 1).Value = "Checklist Number";
                    worksheet.Cell(1, 2).Value = "Is Active";
                    int row = 2;
                    foreach (var item in data)
                    {
                        worksheet.Cell(row, 1).Value = item.ChecklistNumber;
                        worksheet.Cell(row, 2).Value = item.IsActive ? "Yes" : "No";
                        row++;
                    }
                    worksheet.Columns().AdjustToContents();
                    using (var stream = new MemoryStream())
                    {
                        workbook.SaveAs(stream);
                        return stream.ToArray();
                    }
                }
            }
            return await PagedList<PMChecklistHeaderDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }
        public void AddPMChecklistHeader(PMChecklistHeaderDto pmChecklistHeaderDto)
        {
            var entity = _mapper.Map<PMChecklistHeader>(pmChecklistHeaderDto);
            _context.PMChecklistHeader.Add(entity);
        }
        public void DeletePMChecklistHeader(PMChecklistHeader pmChecklistHeader)
        {
            pmChecklistHeader.IsActive = false;
            _context.Entry(pmChecklistHeader).State = EntityState.Modified;
        }
        public async Task<PMChecklistHeader> GetPMChecklistHeaderById(int id)
        {
            var header = await _context.PMChecklistHeader
                .Where(x => x.PMChecklistId == id && x.IsActive == true)
                .FirstOrDefaultAsync();
            if (header != null)
            {
                header.PMChecklistLines = await _context.PMChecklistLines
                    .Where(line => line.PMChecklistId == id)
                    .ToListAsync();
            }
            return header;
        }
        public async Task<PMChecklistHeaderDto> GetPMChecklistHeaderDtoById(int id)
        {
            return await _context.PMChecklistHeader
                .Where(h => h.PMChecklistId == id && h.IsActive == true)
                .Select(h => new PMChecklistHeaderDto
                {
                    PMChecklistId = h.PMChecklistId,
                    ChecklistNumber = h.ChecklistNumber,
                    IsActive = h.IsActive,
                    PMChecklistLines = h.PMChecklistLines.Where(l => l.IsActive).Select(l => new PMChecklistLineDto
                    {
                        PMChecklistlineId = l.PMChecklistlineId,
                        PMChecklistId = l.PMChecklistId,
                        Section = l.Section,
                        Header = l.Header,
                        Specifications = l.Specifications,
                        Description = l.Description,
                        RevisionNo = l.RevisionNo,
                        IsActive = l.IsActive,
                        WRF = l.WRF
                    }).ToList()
                }).SingleOrDefaultAsync();
        }
        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdatePMChecklistHeader(PMChecklistHeader pmChecklistHeader)
        {
            _context.Entry(pmChecklistHeader).State = EntityState.Modified;
        }
    }
} 