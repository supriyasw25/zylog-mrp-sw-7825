using Zylog_Domain.Data;
using Zylog_Domain.Dtos;
using Zylog_Domain.Helpers;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Model.Masters;
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ClosedXML.Excel;
namespace Zylog_Domain.Repositories
{
    public class CompanyRepository : ICompany
    {
        private bool isDisposed;
        private readonly DataContext _context;
        private readonly IMapper _mapper;
        public CompanyRepository(DataContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<object> GetCompanyMasterListDetails(ParameterParams parameterParams)
        {
            var query = from c in _context.Company
                        where c.IsActive == true
                        orderby c.CompanyId descending
                        select new CompanyDto
                        {
                            CompanyId = c.CompanyId,
                            CompanyName = c.CompanyName,
                            Address = c.Address,
                            CountryRegion = c.CountryRegion,
                            PrintingHeader = c.PrintingHeader,
                            TelephoneNumber1 = c.TelephoneNumber1,
                            IsActive = c.IsActive
                        };

            if (!string.IsNullOrEmpty(parameterParams.searchPagination))
            {
                string search = parameterParams.searchPagination.ToLower();
                query = query.Where(x => x.CompanyName.ToLower().Contains(search) || x.Address.ToLower().Contains(search));
            }

            if (parameterParams.Isexceldownload)
            {
                var data = await query.AsNoTracking().ToListAsync();

                using (var workbook = new ClosedXML.Excel.XLWorkbook())
                {
                    var worksheet = workbook.Worksheets.Add("Company List");
                     
                    //worksheet.Cell(1, 1).Value = "Company ID";
                    worksheet.Cell(1, 1).Value = "Company Name";
                    worksheet.Cell(1, 2).Value = "Address";
                    worksheet.Cell(1, 3).Value = "Country/Region";
                    worksheet.Cell(1, 4).Value = "Printing Header";
                    worksheet.Cell(1, 5).Value = "Telephone Number";
                    worksheet.Cell(1, 6).Value = "Is Active";

                    int row = 2;
                    foreach (var item in data)
                    {
                        //worksheet.Cell(row, 1).Value = item.CompanyId;
                        worksheet.Cell(row, 1).Value = item.CompanyName;
                        worksheet.Cell(row, 2).Value = item.Address;
                        worksheet.Cell(row, 3).Value = item.CountryRegion;
                        worksheet.Cell(row, 4).Value = item.PrintingHeader;
                        worksheet.Cell(row, 5).Value = item.TelephoneNumber1;
                        worksheet.Cell(row, 6).Value = item.IsActive ? "Yes" : "No";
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
            return await PagedList<CompanyDto>.CreateAsync(
                query.AsNoTracking(),
                parameterParams.PageNumber,
                parameterParams.PageSize);
        }

        public async Task<bool> CompanyNameExistsAsync(string companyName)
        {
            return await _context.Company.AnyAsync(c => c.CompanyName.ToLower() == companyName.ToLower());
        }
        public void AddCompanyMaster(CompanyDto companyDto)
        {
            var company = _mapper.Map<Company>(companyDto);
         
            _context.Company.Add(company);
        }
        public void DeleteCompanyMaster(Company companyMaster)
        {
            companyMaster.IsActive = false;
            _context.Entry(companyMaster).State = EntityState.Modified;
        }
        public async Task<Company> GetCompanyMasterById(int id)
        {
            return await _context.Company.SingleOrDefaultAsync(x => x.CompanyId == id && x.IsActive == true);
        }
        public async Task<CompanyDto> GetCompanyById(int id)
        {
            return await _context.Company
                .Where(c => c.CompanyId == id && c.IsActive == true)
                .Select(c => new CompanyDto
                {
                    CompanyId = c.CompanyId,
                    CompanyName = c.CompanyName,
                    Address = c.Address,
                    CountryRegion = c.CountryRegion,
                    PrintingHeader = c.PrintingHeader,
                    TelephoneNumber1 = c.TelephoneNumber1,
                    IsActive = c.IsActive
                })
                .SingleOrDefaultAsync();
        }
        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
        public void UpdateCompanyMaster(Company company)
        {
            _context.Entry(company).State = EntityState.Modified;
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