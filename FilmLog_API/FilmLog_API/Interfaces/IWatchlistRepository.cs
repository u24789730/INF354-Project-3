using FilmLog_API.Models;

namespace FilmLog_API.Interfaces
{
    public interface IWatchlistRepository
    {
        Task<List<WatchlistItem>> GetWatchlist(int userId);
        Task<WatchlistItem> AddToWatchlist(WatchlistItem item);
        Task<bool> RemoveFromWatchlist(string title, int userId);
        Task<WatchlistItem?> GetByTitle(string title, int userId);
    }
}
