using FilmLog_API.Data;
using FilmLog_API.Interfaces;
using FilmLog_API.Models;
using Microsoft.EntityFrameworkCore;

namespace FilmLog.API.Repositories
{
    public class WatchedRepository : IWatchedRepository
    {
        private readonly AppDbContext _context;

        public WatchedRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<WatchedItem>> GetWatched(int userId)
        {
            return await _context.WatchedItems.Where(w => w.UserId == userId)
                .ToListAsync();
        }

        public async Task<WatchedItem> AddToWatched(WatchedItem item)
        {
            _context.WatchedItems.Add(item);
            await _context.SaveChangesAsync();
            return item;
        }

        public async Task<WatchedItem?> GetById(int id, int userId)
        {
            return await _context.WatchedItems.FirstOrDefaultAsync(w => w.Id == id && w.UserId == userId);
        }

        public async Task<WatchedItem> UpdateWatched(WatchedItem item)
        {
            _context.WatchedItems.Update(item);
            await _context.SaveChangesAsync();
            return item;
        }

        public async Task<bool> RemoveFromWatched(int id, int userId)
        {
            var item = await GetById(id, userId);
            if (item == null) return false;
            _context.WatchedItems.Remove(item);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<WatchedItem?> ResetTimesWatched(int id, int userId)
        {
            var item = await GetById(id, userId);
            if (item == null) return null;
            item.TimesWatched = 1;
            await _context.SaveChangesAsync();
            return item;
        }
    }
}