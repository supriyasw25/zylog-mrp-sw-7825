using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface ICompany
    {
        Task<object> GetCompanyMasterListDetails(ParameterParams parameterParams);
        void AddCompanyMaster(CompanyDto companyDto);
        Task<bool> CompanyNameExistsAsync(string companyName);
        Task<Company> GetCompanyMasterById(int id);
        Task<CompanyDto> GetCompanyById(int id);
        Task<bool> SaveAllAsync();
        void DeleteCompanyMaster(Company companyMaster);
        void UpdateCompanyMaster(Company company);
    }
} 