using Zylog_Domain.Entities;

namespace Zylog_Domain.Interfaces
{
    public interface ITokenService
    {
        Task<string> CreateToken(AppUser user, int expiryMin = 0);
    }
}
