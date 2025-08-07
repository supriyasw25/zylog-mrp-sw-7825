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
    public class WarehouseRepository : IWarehouse
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public WarehouseRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<object> GetWarehouseMasterListDetails(ParameterParams parameterParams)
        {
            var query = from w in _context.Warehouse 
                        join l in _context.Location on w.Location equals l.LocationId
                        join b in _context.Branch on w.BusinessPlaceID equals b.BrId
                        where w.IsActive == true
                        orderby w.WarehouseId descending
                        select new WarehouseDto
                        {
                            WarehouseId = w.WarehouseId,
                            WarehouseCode = w.WarehouseCode,
                            WarehouseName = w.WarehouseName,
                            Street = w.Street,
                            BranchName = b.BranchName,
                            LocationName = l.Name,
                            Block = w.Block,
                            ZipCode = w.ZipCode,
                            City = w.City,
                            County = w.County,
                            Country_Region = w.Country_Region,
                            State = w.State,
                            Location = w.Location,
                            BusinessPlaceID = w.BusinessPlaceID,
                            WHSMapping = w.WHSMapping,
                            IsActive = w.IsActive
                        };
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.WarehouseName.ToLower().Contains(search) ||
                                         x.WarehouseCode.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                var data = await query.AsNoTracking().ToListAsync();
                using (var workbook = new XLWorkbook())
                {
                    var worksheet = workbook.Worksheets.Add("Warehouse List");
                    //worksheet.Cell(1, 1).Value = "Warehouse ID";
                    worksheet.Cell(1, 1).Value = "Warehouse Code";
                    worksheet.Cell(1, 2).Value = "Warehouse Name";
                    worksheet.Cell(1, 3).Value = "Street";
                    worksheet.Cell(1, 4).Value = "Branch Name";
                    worksheet.Cell(1, 5).Value = "Location Name";
                    worksheet.Cell(1, 6).Value = "Block";
                    worksheet.Cell(1, 7).Value = "Zip Code";
                    worksheet.Cell(1, 8).Value = "City";
                    worksheet.Cell(1, 9).Value = "County";
                    worksheet.Cell(1, 10).Value = "Country/Region";
                    worksheet.Cell(1, 11).Value = "State";
                    worksheet.Cell(1, 12).Value = "Location";
                    worksheet.Cell(1, 13).Value = "Business Place ID";
                    worksheet.Cell(1, 14).Value = "WHS Mapping";
                    worksheet.Cell(1, 15).Value = "Is Active";
                    int row = 2;
                    foreach (var item in data)
                    {
                        //worksheet.Cell(row, 1).Value = item.WarehouseId;
                        worksheet.Cell(row, 1).Value = item.WarehouseCode;
                        worksheet.Cell(row, 2).Value = item.WarehouseName;
                        worksheet.Cell(row, 3).Value = item.Street;
                        worksheet.Cell(row, 4).Value = item.BranchName;
                        worksheet.Cell(row, 5).Value = item.LocationName;
                        worksheet.Cell(row, 6).Value = item.Block;
                        worksheet.Cell(row, 7).Value = item.ZipCode;
                        worksheet.Cell(row, 8).Value = item.City;
                        worksheet.Cell(row, 9).Value = item.County;
                        worksheet.Cell(row, 10).Value = item.Country_Region;
                        worksheet.Cell(row, 11).Value = item.State;
                        worksheet.Cell(row, 12).Value = item.Location;
                        worksheet.Cell(row, 13).Value = item.BusinessPlaceID;
                        worksheet.Cell(row, 14).Value = item.WHSMapping;
                        worksheet.Cell(row, 15).Value = item.IsActive ? "Yes" : "No";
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
            return await PagedList<WarehouseDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }
        public void AddWarehouseMaster(WarehouseDto warehouseDto)
        {
            var entity = _mapper.Map<Warehouse>(warehouseDto);
            entity.IsActive = true;
            _context.Set<Warehouse>().Add(entity);
        }
        public void DeleteWarehouseMaster(Warehouse warehouseMaster)
        {
            warehouseMaster.IsActive = false;
            _context.Entry(warehouseMaster).State = EntityState.Modified;
        }
        public async Task<Warehouse> GetWarehouseMasterById(int id)
        {
            return await _context.Set<Warehouse>()
                .SingleOrDefaultAsync(x => x.WarehouseId == id && x.IsActive == true);
        }



        public async Task<WarehouseDto> GetWarehouseById(int id)
        {
            var result = await (from w in _context.Warehouse
                                join b in _context.Branch on w.BusinessPlaceID equals b.BrId
                                join l in _context.Location on w.Location equals l.LocationId
                                where w.WarehouseId == id && w.IsActive == true
                                select new WarehouseDto
                                {
                                    WarehouseId = w.WarehouseId,
                                    WarehouseCode = w.WarehouseCode,
                                    WarehouseName = w.WarehouseName,
                                    Street = w.Street,
                                    Block = w.Block,
                                    ZipCode = w.ZipCode,
                                    City = w.City,
                                    County = w.County,
                                    Country_Region = w.Country_Region,
                                    State = w.State,
                                    Location = w.Location,
                                    BusinessPlaceID = w.BusinessPlaceID,
                                    WHSMapping = w.WHSMapping,
                                    IsActive = w.IsActive,
                                    BranchName = b.BranchName,
                                    LocationName = l.Name
                                }).SingleOrDefaultAsync();

            return result;
        }   

        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdateWarehouseMaster(Warehouse warehouse)
        {
            _context.Entry(warehouse).State = EntityState.Modified;
        }
    }
} 