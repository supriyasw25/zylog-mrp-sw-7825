using Zylog_Domain.Data;
using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Model.Masters;
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using System.Linq;
using System.Threading.Tasks;
using ClosedXML.Excel;

namespace Zylog_Domain.Repositories
{
    public class BOMRepository : IBOM
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public BOMRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<object> GetBOMMasterListDetails(ParameterParams parameterParams)
        {
            var query = from b in _context.Set<BOM>()
                        join i in _context.Set<Item>() on b.ItemId equals i.ItemId
                        join pi in _context.Set<Item>() on b.ParentItemId equals pi.ItemId
                        where b.IsActive == true
                        orderby b.BomId descending
                        select new BOMDto
                        {
                            BomId = b.BomId,
                            ItemId = b.ItemId,
                            ParentItemId = b.ParentItemId,
                            Quantity = b.Quantity,
                            IsActive = b.IsActive,
                            ItemNo = i.ItemNo,
                            ParentItemNo = pi.ItemNo
                        };
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.ItemNo.ToLower().Contains(search) || x.ParentItemNo.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                var data = await query.AsNoTracking().ToListAsync();
                using (var workbook = new ClosedXML.Excel.XLWorkbook())
                {
                    var worksheet = workbook.Worksheets.Add("BOM List");
                    worksheet.Cell(1, 1).Value = "BOM ID";
                    worksheet.Cell(1, 2).Value = "Item No";
                    worksheet.Cell(1, 3).Value = "Parent Item No";
                    worksheet.Cell(1, 4).Value = "Quantity";
                    worksheet.Cell(1, 5).Value = "Is Active";
                    int row = 2;
                    foreach (var item in data)
                    {
                        worksheet.Cell(row, 1).Value = item.BomId;
                        worksheet.Cell(row, 2).Value = item.ItemNo;
                        worksheet.Cell(row, 3).Value = item.ParentItemNo;
                        worksheet.Cell(row, 4).Value = item.Quantity;
                        worksheet.Cell(row, 5).Value = item.IsActive ? "Yes" : "No";
                        row++;
                    }
                    worksheet.Columns().AdjustToContents();
                    using (var stream = new System.IO.MemoryStream())
                    {
                        workbook.SaveAs(stream);
                        return stream.ToArray();
                    }
                }
            }
            return await PagedList<BOMDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }
        public void AddBOMMaster(BOMDto bomDto)
        {
            var bom = _mapper.Map<BOM>(bomDto);
            bom.IsActive = true;
            _context.Set<BOM>().Add(bom);
        }
        public void DeleteBOMMaster(BOM bomMaster)
        {
            bomMaster.IsActive = false;
            _context.Entry(bomMaster).State = EntityState.Modified;
        }
        public async Task<BOM> GetBOMMasterById(int id)
        {
            var BomMaster = await _context.BOM.Where(x => x.BomId == id && x.IsActive == true).FirstOrDefaultAsync();
            return BomMaster;
                } 
        public async Task<BOMDto> GetBOMById(int id)
        {
            return await (
                from b in _context.BOM
                join i in _context.Item on b.ItemId equals i.ItemId
                join pi in _context.Item on b.ParentItemId equals pi.ItemId
                where b.BomId == id && b.IsActive == true
                select new BOMDto
                {
                    BomId = b.BomId,
                    ItemId = b.ItemId,
                    ParentItemId = b.ParentItemId,
                    Quantity = b.Quantity,
                    IsActive = b.IsActive,
                    ItemNo = i.ItemNo,
                    ParentItemNo = pi.ItemNo
                }
            ).FirstOrDefaultAsync();
        }

        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdateBOMMaster(BOM bom)
        {
            _context.Entry(bom).State = EntityState.Modified;
        }
    }
} 