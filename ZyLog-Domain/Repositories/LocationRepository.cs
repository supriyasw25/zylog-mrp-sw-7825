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
    public class LocationRepository : ILocation
    {
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public LocationRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<object> GetLocationMasterListDetails(ParameterParams parameterParams)
        {
            var query = from l in _context.Location
                        where l.IsActive == true
                        orderby l.LocationCode descending
                        select new LocationDto
                        {
                            LocationId = l.LocationId,
                            LocationCode = l.LocationCode,
                            Name = l.Name,
                            Street = l.Street,
                            Block = l.Block,
                            ZipCode = l.ZipCode,
                            City = l.City,
                            Country_Region = l.Country_Region,
                            State = l.State,
                            Building_Floor_Room = l.Building_Floor_Room,
                            IsActive = l.IsActive
                        };
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.Name.ToLower().Contains(search) ||
                                         x.City.ToLower().Contains(search) ||
                                         x.State.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                var data = await query.AsNoTracking().ToListAsync();
                using (var workbook = new XLWorkbook())
                {
                    var worksheet = workbook.Worksheets.Add("Location List");
                    //worksheet.Cell(1, 1).Value = "Location ID";
                    worksheet.Cell(1, 1).Value = "Location Code";
                    worksheet.Cell(1, 2).Value = "Name";
                    worksheet.Cell(1, 3).Value = "Street";
                    worksheet.Cell(1, 4).Value = "Block";
                    worksheet.Cell(1, 5).Value = "Zip Code";
                    worksheet.Cell(1, 6).Value = "City";
                    worksheet.Cell(1, 7).Value = "Country/Region";
                    worksheet.Cell(1, 8).Value = "State";
                    worksheet.Cell(1, 9).Value = "Building/Floor/Room";
                    worksheet.Cell(1, 10).Value = "Is Active";
                    int row = 2;
                    foreach (var item in data)
                    {
                       // worksheet.Cell(row, 1).Value = item.LocationId;
                        worksheet.Cell(row, 1).Value = item.LocationCode;
                        worksheet.Cell(row, 2).Value = item.Name;
                        worksheet.Cell(row, 3).Value = item.Street;
                        worksheet.Cell(row, 4).Value = item.Block;
                        worksheet.Cell(row, 5).Value = item.ZipCode;
                        worksheet.Cell(row, 6).Value = item.City;
                        worksheet.Cell(row, 7).Value = item.Country_Region;
                        worksheet.Cell(row, 8).Value = item.State;
                        worksheet.Cell(row, 9).Value = item.Building_Floor_Room;
                        worksheet.Cell(row, 10).Value = item.IsActive ? "Yes" : "No";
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
            return await PagedList<LocationDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }
        public void AddLocationMaster(LocationDto locationDto)
        {
            var entity = _mapper.Map<Location>(locationDto);
            entity.IsActive = true;
            _context.Set<Location>().Add(entity);
        }
        public void DeleteLocationMaster(Location locationMaster)
        {
            locationMaster.IsActive = false;
            _context.Entry(locationMaster).State = EntityState.Modified;
        }
        public async Task<Location> GetLocationMasterById(int id)
        {
            return await _context.Set<Location>()
                .SingleOrDefaultAsync(x => x.LocationId == id && x.IsActive == true);
        } 
        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdateLocationMaster(Location location)
        {
            _context.Entry(location).State = EntityState.Modified;
        }
    }
} 