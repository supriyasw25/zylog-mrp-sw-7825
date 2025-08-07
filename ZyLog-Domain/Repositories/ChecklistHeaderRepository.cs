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
    public class ChecklistHeaderRepository : IChecklistHeader
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public ChecklistHeaderRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<object> GetChecklistHeaderListDetails(ParameterParams parameterParams)
        {
            var query = _context.QualityChecklistHeader
                .Include(h => h.QualityChecklistLines)
                .Where(h => h.IsActive == true)
                .OrderByDescending(h => h.ChecklistHeaderId)
                .Select(h => new QualityChecklistHeaderDto
                {
                    ChecklistHeaderId = h.ChecklistHeaderId,
                    ChecklistNumber = h.ChecklistNumber,
                    NumberOfPoints = h.NumberOfPoints,
                    IsActive = h.IsActive,

                    QualityChecklistLines = h.QualityChecklistLines.Where(l => l.IsActive).Select(l => new QualityChecklistLineDto
                    {
                        ChecklistLineId = l.ChecklistLineId,
                        ChecklistHeaderId = l.ChecklistHeaderId,
                        Section = l.Section,
                        Specifications = l.Specifications,
                        Description = l.Description,
                        IsActive = l.IsActive,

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
                    var worksheet = workbook.Worksheets.Add("ChecklistHeader List");
                    worksheet.Cell(1, 1).Value = "Checklist Number";
                    worksheet.Cell(1, 2).Value = "Number Of Points";
                    worksheet.Cell(1, 3).Value = "Is Active";
                    worksheet.Cell(1, 4).Value = "Created Date";
                    worksheet.Cell(1, 5).Value = "Updated Date";
                    int row = 2;
                    foreach (var item in data)
                    {
                        worksheet.Cell(row, 1).Value = item.ChecklistNumber;
                        worksheet.Cell(row, 2).Value = item.NumberOfPoints;
                        worksheet.Cell(row, 3).Value = item.IsActive ? "Yes" : "No";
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
            return await PagedList<QualityChecklistHeaderDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }
        public void AddChecklistHeader(QualityChecklistHeaderDto checklistHeaderDto)
        {
            var entity = _mapper.Map<QualityChecklistHeader>(checklistHeaderDto);
            _context.QualityChecklistHeader.Add(entity);
        }
        public void DeleteChecklistHeader(QualityChecklistHeader checklistHeader)
        {
            checklistHeader.IsActive = false;
            _context.Entry(checklistHeader).State = EntityState.Modified;
        }


        public async Task<QualityChecklistHeader> GetChecklistHeaderById(int id)
        {
            var header = await _context.QualityChecklistHeader
                .Where(x => x.ChecklistHeaderId == id && x.IsActive == true)
                .FirstOrDefaultAsync();

            if (header != null)
            {
                header.QualityChecklistLines = await _context.QualityChecklistLines
                    .Where(line => line.ChecklistHeaderId == id)
                    .ToListAsync();
            }

            return header;
        }


        public async Task<QualityChecklistHeaderDto> GetChecklistHeaderDtoById(int id)
        {
            return await _context.QualityChecklistHeader
                .Where(h => h.ChecklistHeaderId == id && h.IsActive == true)
                .Select(h => new QualityChecklistHeaderDto
                {
                    ChecklistHeaderId = h.ChecklistHeaderId,
                    ChecklistNumber = h.ChecklistNumber,
                    NumberOfPoints = h.NumberOfPoints,
                    IsActive = h.IsActive,
                     
                    QualityChecklistLines = h.QualityChecklistLines.Where(l => l.IsActive).Select(l => new QualityChecklistLineDto
                    {
                        ChecklistLineId = l.ChecklistLineId,
                        ChecklistHeaderId = l.ChecklistHeaderId,
                        Section = l.Section,
                        Specifications = l.Specifications,
                        Description = l.Description,
                        IsActive = l.IsActive,
                        
                    }).ToList()
                }).SingleOrDefaultAsync();
        }
        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdateChecklistHeader(QualityChecklistHeader checklistHeader)
        {
            _context.Entry(checklistHeader).State = EntityState.Modified;
        }
    }
}