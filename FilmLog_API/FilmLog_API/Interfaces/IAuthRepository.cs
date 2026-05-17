using FilmLog_API.Models;

namespace FilmLog_API.Interfaces
{
    public interface IAuthRepository
    {
        Task<User?> GetUserByEmail(string email);
        Task<User> Register(User user);
    }
}
