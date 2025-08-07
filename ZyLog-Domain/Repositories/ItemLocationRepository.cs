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

namespace Zylog_Domain.Repositories
{
    public class ItemLocationRepository : IItemLocation
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public ItemLocationRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<object> GetItemLocationMasterListDetails(ParameterParams parameterParams)
        {
            var query = from il in _context.ItemLocation
                        join b in _context.Branch on il.BranchId equals b.BrId
                        join c in _context.Company on il.CompanyId equals c.CompanyId
                        join i in _context.Item on il.ItemId equals i.ItemId
                        where il.IsActive == true
                        orderby il.ItemLocationId descending
                        select new ItemLocationDto
                        {
                            ItemLocationID = il.ItemLocationId,
                            BranchId = il.BranchId,
                            BranchName = b.BranchName,
                            CompanyId = il.CompanyId,
                            CompanyName = c.CompanyName, 
                            ItemId = il.ItemId,
                            ItemName = i.ItemNo,
                            LocationName = il.LocationName,
                            Description = il.Description,
                            LocationType = il.LocationType,
                            Length = il.Length,
                            Breadth = il.Breadth,
                            Height = il.Height,
                            MaxWeightCapacity = il.MaxWeightCapacity,
                            MaxWeightNumber = il.MaxWeightNumber,
                            EnabledFlag = il.EnabledFlag,
                            IsActive = il.IsActive,
                             
                        };

            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x =>
                    x.LocationName.ToLower().Contains(search) ||
                    x.Description.ToLower().Contains(search) ||
                    x.BranchName.ToLower().Contains(search) || // Include joined values in search
                    x.CompanyName.ToLower().Contains(search) ||
                    x.ItemName.ToLower().Contains(search));
            }

            if (parameterParams.Isexceldownload)
            {
                var data = await query.AsNoTracking().ToListAsync();
                using (var workbook = new ClosedXML.Excel.XLWorkbook())
                {
                    var worksheet = workbook.Worksheets.Add("ItemLocation List");
                    worksheet.Cell(1, 1).Value = "Item Location ID";
                    worksheet.Cell(1, 2).Value = "Branch Name";
                    worksheet.Cell(1, 3).Value = "Company Name";
                    worksheet.Cell(1, 4).Value = "Item Name";
                    worksheet.Cell(1, 5).Value = "Location Name";
                    worksheet.Cell(1, 6).Value = "Description";
                    worksheet.Cell(1, 7).Value = "Location Type";
                    worksheet.Cell(1, 8).Value = "Length";
                    worksheet.Cell(1, 9).Value = "Breadth";
                    worksheet.Cell(1, 10).Value = "Height";
                    worksheet.Cell(1, 11).Value = "Max Weight Capacity";
                    worksheet.Cell(1, 12).Value = "Max Weight Number";
                    worksheet.Cell(1, 13).Value = "Enabled Flag";
                    worksheet.Cell(1, 14).Value = "Is Active";
                    worksheet.Cell(1, 15).Value = "Created By";
                    worksheet.Cell(1, 16).Value = "Created Date";
                    worksheet.Cell(1, 17).Value = "Updated By";
                    worksheet.Cell(1, 18).Value = "Updated Date";
                    int row = 2;
                    foreach (var item in data)
                    {
                        worksheet.Cell(row, 1).Value = item.ItemLocationID;
                        worksheet.Cell(row, 2).Value = item.BranchName;
                        worksheet.Cell(row, 3).Value = item.CompanyName;
                        worksheet.Cell(row, 4).Value = item.ItemName;
                        worksheet.Cell(row, 5).Value = item.LocationName;
                        worksheet.Cell(row, 6).Value = item.Description;
                        worksheet.Cell(row, 7).Value = item.LocationType;
                        worksheet.Cell(row, 8).Value = item.Length;
                        worksheet.Cell(row, 9).Value = item.Breadth;
                        worksheet.Cell(row, 10).Value = item.Height;
                        worksheet.Cell(row, 11).Value = item.MaxWeightCapacity;
                        worksheet.Cell(row, 12).Value = item.MaxWeightNumber;
                        worksheet.Cell(row, 13).Value = item.EnabledFlag ? "Yes" : "No";
                        worksheet.Cell(row, 14).Value = item.IsActive ? "Yes" : "No";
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

            return await PagedList<ItemLocationDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }


        public void AddItemLocationMaster(ItemLocationDto itemLocationDto)
        {
            var entity = _mapper.Map<ItemLocation>(itemLocationDto);
            _context.ItemLocation.Add(entity);
        }

        public void DeleteItemLocationMaster(ItemLocation itemLocationMaster)
        {
            itemLocationMaster.IsActive = false;
            _context.Entry(itemLocationMaster).State = EntityState.Modified;
        }

        public async Task<ItemLocation> GetItemLocationMasterById(int id)
        { 
            var itemlocation = await _context.ItemLocation.Where(x => x.ItemLocationId == id && x.IsActive == true).FirstOrDefaultAsync();
            return itemlocation;
        }

        public async Task<ItemLocationDto> GetItemLocationById(int id)
        {
            return await (from il in _context.ItemLocation
                          join b in _context.Branch on il.BranchId equals b.BrId
                          join c in _context.Company on il.CompanyId equals c.CompanyId
                          join i in _context.Item on il.ItemId equals i.ItemId
                          where il.ItemLocationId == id && il.IsActive == true
                          select new ItemLocationDto
                          {
                              ItemLocationID = il.ItemLocationId,
                              BranchId = il.BranchId,
                              BranchName = b.BranchName,
                              CompanyId = il.CompanyId,
                              CompanyName = c.CompanyName,
                              ItemId = il.ItemId,
                              ItemName = i.ItemNo,
                              LocationName = il.LocationName,
                              Description = il.Description,
                              LocationType = il.LocationType,
                              Length = il.Length,
                              Breadth = il.Breadth,
                              Height = il.Height,
                              MaxWeightCapacity = il.MaxWeightCapacity,
                              MaxWeightNumber = il.MaxWeightNumber,
                              EnabledFlag = il.EnabledFlag,
                              IsActive = il.IsActive
                          }).SingleOrDefaultAsync();
        }


        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }

        public void UpdateItemLocationMaster(ItemLocation itemLocation)
        {
            _context.Entry(itemLocation).State = EntityState.Modified;
        }
    }
} 