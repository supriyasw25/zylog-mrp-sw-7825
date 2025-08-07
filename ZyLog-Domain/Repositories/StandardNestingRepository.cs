using Zylog_Domain.Data;
using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Model.Masters;
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using System.Linq;
using System.Threading.Tasks;
using System.Collections.Generic;
using ClosedXML.Excel;
using System.IO;

namespace Zylog_Domain.Repositories
{
    public class StandardNestingRepository : IStandardNesting
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public StandardNestingRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<object> GetStandardNestingListDetails(ParameterParams parameterParams)
        {
            var query = from s in _context.StandardNesting.Include(x => x.Item)
                        where s.IsActive == true
                        orderby s.NestingId descending
                        select new StandardNestingDto
                        {
                            NestingId = s.NestingId,
                            PattenName = s.PattenName,
                            PattenType = s.PattenType,
                            ItemId = s.ItemId,
                            ItemName = s.Item.ItemNo,  
                            MainPartId = s.MainPartId,
                            ChildPartId = s.ChildPartId,
                            Flag = s.Flag,
                            FileName = s.FileName,
                            FilePath = s.FilePath,
                            Filetype = s.Filetype,
                            SequenceNo = s.SequenceNo,
                            IsActive = s.IsActive
                        };

            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.PattenName.ToLower().Contains(search));
            }

            if (parameterParams.Isexceldownload)
            {
                var data = await query.AsNoTracking().ToListAsync();
                using (var workbook = new XLWorkbook())
                {
                    var worksheet = workbook.Worksheets.Add("StandardNesting List");

                    // Add headers including ItemName
                    worksheet.Cell(1, 1).Value = "NestingId";
                    worksheet.Cell(1, 2).Value = "ItemId";
                    worksheet.Cell(1, 3).Value = "ItemName";
                    worksheet.Cell(1, 4).Value = "MainPartId";
                    worksheet.Cell(1, 5).Value = "ChildPartId";
                    worksheet.Cell(1, 6).Value = "Flag";
                    worksheet.Cell(1, 7).Value = "FileName";
                    worksheet.Cell(1, 8).Value = "FilePath";
                    worksheet.Cell(1, 9).Value = "Filetype";
                    worksheet.Cell(1, 10).Value = "SequenceNo";
                    worksheet.Cell(1, 11).Value = "IsActive";

                    int row = 2;
                    foreach (var item in data)
                    {
                        worksheet.Cell(row, 1).Value = item.NestingId;
                        worksheet.Cell(row, 2).Value = item.ItemId;
                        worksheet.Cell(row, 3).Value = item.ItemName; // <-- Added this
                        worksheet.Cell(row, 4).Value = item.MainPartId;
                        worksheet.Cell(row, 5).Value = item.ChildPartId;
                        worksheet.Cell(row, 6).Value = item.Flag;
                        worksheet.Cell(row, 7).Value = item.FileName;
                        worksheet.Cell(row, 8).Value = item.FilePath;
                        worksheet.Cell(row, 9).Value = item.Filetype;
                        worksheet.Cell(row, 10).Value = item.SequenceNo;
                        worksheet.Cell(row, 11).Value = item.IsActive ? "Yes" : "No";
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

            return await PagedList<StandardNestingDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }

        public void AddStandardNesting(StandardNestingDto standardNestingDto)
        {
            var entity = _mapper.Map<StandardNesting>(standardNestingDto);
            _context.StandardNesting.Add(entity);
        }

        public void DeleteStandardNesting(StandardNesting standardNesting)
        {
            standardNesting.IsActive = false;
            _context.Entry(standardNesting).State = EntityState.Modified;
        }

        public async Task<StandardNesting> GetStandardNestingById(int id)
        {
            return await _context.StandardNesting.Where(x => x.NestingId == id && x.IsActive == true).FirstOrDefaultAsync();
        }

        public async Task<StandardNestingDto> GetStandardNestingDtoById(int id)
        {
            var dto = await (from s in _context.StandardNesting
                          join i in _context.Item on s.ItemId equals i.ItemId
                          where s.NestingId == id && s.IsActive == true
                          select new StandardNestingDto
                          {
                              NestingId = s.NestingId,
                              ItemId = s.ItemId,
                              MainPartId = s.MainPartId,
                              ChildPartId = s.ChildPartId,
                              Flag = s.Flag,
                              FileName = s.FileName,
                              FilePath = s.FilePath,
                              Filetype = s.Filetype,
                              SequenceNo = s.SequenceNo,
                            PattenName = s.PattenName,
                            PattenType = s.PattenType,
                              IsActive = s.IsActive,
                              ItemName = i.ItemNo
                          }).SingleOrDefaultAsync();

            // Add base64 file content if file exists
            if (dto != null && !string.IsNullOrEmpty(dto.FilePath))
            {
                try
                {
                    string fileFullPath = Path.Combine(Directory.GetCurrentDirectory(), dto.FilePath);
                    if (File.Exists(fileFullPath))
                    {
                        byte[] fileBytes = await File.ReadAllBytesAsync(fileFullPath);
                        string base64String = Convert.ToBase64String(fileBytes);
                        dto.FileBase64 = base64String;
                    }
                }
                catch
                {
                    dto.FileBase64 = null;
                }
            }
            return dto;
        }


        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }

        public void UpdateStandardNesting(StandardNesting standardNesting)
        {
            _context.Entry(standardNesting).State = EntityState.Modified;
        }
    }
} 