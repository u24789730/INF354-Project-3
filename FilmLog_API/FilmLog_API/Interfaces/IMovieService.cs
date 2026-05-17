using FilmLog_API.DTOs;

namespace FilmLog_API.Interfaces
{
    public interface IMovieService
    {
        Task<MovieDto?> SearchMovie(string title);
    }
}
