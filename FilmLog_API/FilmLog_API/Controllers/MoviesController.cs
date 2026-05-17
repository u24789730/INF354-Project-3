using FilmLog_API.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace FilmLog.API.Controllers
{
    [ApiController]
    [Route("api/movies")]
    public class MoviesController : ControllerBase
    {
        private readonly IMovieService _movieService;

        public MoviesController(IMovieService movieService)
        {
            _movieService = movieService;
        }

        [HttpGet("search")]
        public async Task<IActionResult> Search([FromQuery] string t)
        {
            var movie = await _movieService.SearchMovie(t);
            if (movie == null) return NotFound("Movie not found.");
            return Ok(movie);
        }
    }
}