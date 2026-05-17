using FilmLog_API.DTOs;
using FilmLog_API.Interfaces;
using FilmLog_API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace FilmLog.API.Controllers
{
    [ApiController]
    [Route("api/watched")]
    [Authorize]
    public class WatchedController : ControllerBase
    {
        private readonly IWatchedRepository _watchedRepo;
        private readonly IWatchlistRepository _watchlistRepo;

        public WatchedController(IWatchedRepository watchedRepo, IWatchlistRepository watchlistRepo)
        {
            _watchedRepo = watchedRepo;
            _watchlistRepo = watchlistRepo;
        }

        private int GetUserId() =>
            int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        [HttpGet]
        public async Task<IActionResult> GetWatched()
        {
            var items = await _watchedRepo.GetWatched(GetUserId());
            return Ok(items);
        }

        [HttpPost]
        public async Task<IActionResult> AddToWatched(MovieDto dto)
        {
            var item = new WatchedItem
            {
                Title = dto.Title,
                Year = dto.Year,
                Poster = dto.Poster,
                Actors = dto.Actors,
                Genre = dto.Genre,
                ImdbId = dto.ImdbId,
                TimesWatched = 1,
                UserId = GetUserId()
            };

            await _watchedRepo.AddToWatched(item);
            // Remove from watchlist if it was there
            await _watchlistRepo.RemoveFromWatchlist(dto.Title, GetUserId());
            return Ok(item);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateWatched(int id)
        {
            var item = await _watchedRepo.GetById(id, GetUserId());
            if (item == null) return NotFound("Movie not found in watched list.");
            item.TimesWatched++;
            await _watchedRepo.UpdateWatched(item);
            return Ok(item);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> RemoveFromWatched(int id)
        {
            var result = await _watchedRepo.RemoveFromWatched(id, GetUserId());
            if (!result) return NotFound("Movie not found in watched list.");
            return Ok("Removed from watched list.");
        }

        [HttpPost("reset/{id}")]
        public async Task<IActionResult> ResetTimesWatched(int id)
        {
            var item = await _watchedRepo.ResetTimesWatched(id, GetUserId());
            if (item == null) return NotFound("Movie not found.");
            return Ok(item);
        }
    }
}