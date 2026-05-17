using FilmLog_API.Data;
using FilmLog_API.Interfaces;
using FilmLog_API.Models;
using Microsoft.EntityFrameworkCore;

namespace FilmLog.API.Repositories
{
    public class WatchlistRepository : IWatchlistRepository
    {
        private readonly AppDbContext _context;

        public WatchlistRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<WatchlistItem>> GetWatchlist(int userId)
        {
            return await _context.WatchlistItems.Where(w => w.UserId == userId)
                .ToListAsync();
        }

        public async Task<WatchlistItem> AddToWatchlist(WatchlistItem item)
        {
            _context.WatchlistItems.Add(item);
            await _context.SaveChangesAsync();
            return item;
        }

        public async Task<bool> RemoveFromWatchlist(string title, int userId)
        {
            var item = await _context.WatchlistItems.FirstOrDefaultAsync(w => w.Title == title && w.UserId == userId);
            if (item == null) return false;
            _context.WatchlistItems.Remove(item);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<WatchlistItem?> GetByTitle(string title, int userId)
        {
            return await _context.WatchlistItems.FirstOrDefaultAsync(w => w.Title == title && w.UserId == userId);
        }
    }
}