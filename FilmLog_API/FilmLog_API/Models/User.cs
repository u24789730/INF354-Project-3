namespace FilmLog_API.Models
{
    public class User
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Surname { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string PasswordHash { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public List<WatchlistItem> Watchlist { get; set; } = new();
        public List<WatchedItem> WatchedList { get; set; } = new();
    }
}
