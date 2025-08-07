using Zylog_Domain.Dtos;
using Zylog_Domain.Model.Masters;
using Zylog_Domain.Helpers;
using System.Threading.Tasks;

namespace Zylog_Domain.Interfaces
{
    public interface IPallet
    {
        Task<object> GetPalletMasterListDetails(ParameterParams parameterParams);
        void AddPalletMaster(PalletDto palletDto);
        Task<Pallet> GetPalletMasterById(int id);
        Task<PalletDto> GetPalletById(int id);
        Task<bool> SaveAllAsync();
        void DeletePalletMaster(Pallet palletMaster);
        void UpdatePalletMaster(Pallet pallet);
    }
} 