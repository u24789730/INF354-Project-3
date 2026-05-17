using FilmLog_API.DTOs;
using FilmLog_API.Interfaces;
using FilmLog_API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace FilmLog.API.Controllers
{
    [ApiController]
    [Route("api/watchlist")]
    [Authorize]
    public class WatchlistController : ControllerBase
    {
        private readonly IWatchlistRepository _watchlistRepo;

        public WatchlistController(IWatchlistRepository watchlistRepo)
        {
            _watchlistRepo = watchlistRepo;
        }

        private int GetUserId() =>
            int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        [HttpGet]
        public async Task<IActionResult> GetWatchlist()
        {
            var items = await _watchlistRepo.GetWatchlist(GetUserId());
            return Ok(items);
        }

        [HttpPost]
        public async Task<IActionResult> AddToWatchlist(MovieDto dto)
        {
            var existing = await _watchlistRepo.GetByTitle(dto.Title, GetUserId());
            if (existing != null) return BadRequest("Movie already in watchlist.");

            var item = new WatchlistItem
            {
                Title = dto.Title,
                Year = dto.Year,
                Poster = dto.Poster,
                Actors = dto.Actors,
                Genre = dto.Genre,
                ImdbId = dto.ImdbId,
                UserId = GetUserId()
            };

            await _watchlistRepo.AddToWatchlist(item);
            return Ok(item);
        }

        [HttpDelete("{title}")]
        public async Task<IActionResult> RemoveFromWatchlist(string title)
        {
            var result = await _watchlistRepo.RemoveFromWatchlist(title, GetUserId());
            if (!result) return NotFound("Movie not found in watchlist.");
            return Ok("Removed from watchlist.");
        }
    }
}