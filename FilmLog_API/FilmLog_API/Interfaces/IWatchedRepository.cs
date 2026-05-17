using FilmLog_API.Models;

namespace FilmLog_API.Interfaces
{
    public interface IWatchedRepository
    {
        Task<List<WatchedItem>> GetWatched(int userId);
        Task<WatchedItem> AddToWatched(WatchedItem item);
        Task<WatchedItem?> GetById(int id, int userId);
        Task<WatchedItem> UpdateWatched(WatchedItem item);
        Task<bool> RemoveFromWatched(int id, int userId);
        Task<WatchedItem?> ResetTimesWatched(int id, int userId);
    }
}
