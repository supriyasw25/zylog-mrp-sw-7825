using AutoMapper;
using ClosedXML.Excel;
using Microsoft.EntityFrameworkCore;
using Zylog_Domain.Data;
using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Model.Masters;

namespace Zylog_Domain.Repositories
{
    public class BranchRepository : IBranch
    {
        private bool isDisposed;
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public BranchRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<object> GetBranchMasterListDetails(ParameterParams parameterParams)
        {
            var query = from b in _context.Branch
                        join c in _context.Company on b.CompanyId equals c.CompanyId
                        where b.IsActive == true
                        orderby b.BranchId descending
                        select new BranchDto
                        {
                            BrId = b.BrId,
                            BranchId = b.BranchId ,
                            BranchName = b.BranchName,
                            BranchNameForeign = b.BranchNameForeign,
                            Address = b.Address,
                            Street = b.Street,
                            StreetNo = b.StreetNo,
                            BuildingFloorRoom = b.BuildingFloorRoom,
                            ZipCode = b.ZipCode,
                            Block = b.Block,
                            CompanyId = b.CompanyId ?? 0,
                            CompanyName = c.CompanyName,
                            City = b.City,
                            State = b.State,
                            CountryRegion = b.CountryRegion,
                            IsActive = b.IsActive
                        };
            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.BranchName.ToLower().Contains(search) || x.Address.ToLower().Contains(search));
            }
            if (parameterParams.Isexceldownload)
            {
                var data = await query.AsNoTracking().ToListAsync();
                using (var workbook = new XLWorkbook())
                {
                    var worksheet = workbook.Worksheets.Add("Branch List");
                    worksheet.Cell(1, 1).Value = "Branch ID";
                    worksheet.Cell(1, 2).Value = "Branch Name";
                    worksheet.Cell(1, 3).Value = "Branch Name Foreign";
                    worksheet.Cell(1, 4).Value = "Address";
                    worksheet.Cell(1, 5).Value = "Street";
                    worksheet.Cell(1, 6).Value = "Street No";
                    worksheet.Cell(1, 7).Value = "Building/Floor/Room";
                    worksheet.Cell(1, 8).Value = "Zip Code";
                    worksheet.Cell(1, 9).Value = "Block";
                    worksheet.Cell(1, 10).Value = "Company Name";
                    worksheet.Cell(1, 11).Value = "City";
                    worksheet.Cell(1, 12).Value = "State";
                    worksheet.Cell(1, 13).Value = "Country/Region";
                    worksheet.Cell(1, 14).Value = "Is Active";
                    int row = 2;
                    foreach (var item in data)
                    {
                        worksheet.Cell(row, 1).Value = item.BranchId;
                        worksheet.Cell(row, 2).Value = item.BranchName;
                        worksheet.Cell(row, 3).Value = item.BranchNameForeign;
                        worksheet.Cell(row, 4).Value = item.Address;
                        worksheet.Cell(row, 5).Value = item.Street;
                        worksheet.Cell(row, 6).Value = item.StreetNo;
                        worksheet.Cell(row, 7).Value = item.BuildingFloorRoom;
                        worksheet.Cell(row, 8).Value = item.ZipCode;
                        worksheet.Cell(row, 9).Value = item.Block;
                        worksheet.Cell(row, 10).Value = item.CompanyName;
                        worksheet.Cell(row, 11).Value = item.City;
                        worksheet.Cell(row, 12).Value = item.State;
                        worksheet.Cell(row, 13).Value = item.CountryRegion;
                        worksheet.Cell(row, 14).Value = item.IsActive ? "Yes" : "No";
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
            return await PagedList<BranchDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }

        public async Task<bool> BranchNameExistsAsync(string branchName)
        {
            return await _context.Branch.AnyAsync(c => c.BranchName.ToLower() == branchName.ToLower());
        }
        public void AddBranchMaster(BranchDto branchDto)
        {
            var branch = _mapper.Map<Branch>(branchDto);   
            _context.Branch.Add(branch);
        }
        public void DeleteBranchMaster(Branch branchMaster)
        {
            branchMaster.IsActive = false;
            _context.Entry(branchMaster).State = EntityState.Modified;
        }
        public async Task<Branch> GetBranchMasterById(int id)
        {
            return await _context.Branch.SingleOrDefaultAsync(x => x.BrId == id && x.IsActive == true);
        }
        public async Task<BranchDto> GetBranchById(int id)
        {
            return await _context.Branch
                .Where(b => b.BrId == id && b.IsActive == true)
                .Select(b => new BranchDto
                {
                    BrId=b.BrId,
                    BranchId = b.BranchId,
                    BranchName = b.BranchName,
                    BranchNameForeign = b.BranchNameForeign,
                    Address = b.Address,
                    Street = b.Street,
                    StreetNo = b.StreetNo,
                    BuildingFloorRoom = b.BuildingFloorRoom,
                    ZipCode = b.ZipCode,
                    Block = b.Block,
                    City = b.City,
                    State = b.State,
                    CountryRegion = b.CountryRegion,
                    IsActive = b.IsActive
                })
                .SingleOrDefaultAsync();
        }
        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdateBranchMaster(Branch branch)
        {
            _context.Entry(branch).State = EntityState.Modified;
        }
        public void Dispose()
        {
            Dispose(true);
            GC.SuppressFinalize(this);
        }
        protected virtual void Dispose(bool disposing)
        {
            if (isDisposed) return;
            if (disposing)
            {
                // free managed resources
            }
            isDisposed = true;
            // free native resources here if there are any
        }
    }
}