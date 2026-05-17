using FilmLog_API.DTOs;
using FilmLog_API.Interfaces;

namespace FilmLog.API.Services
{
    public class MovieService : IMovieService
    {
        private readonly HttpClient _httpClient;
        private readonly string _apiKey;

        public MovieService(HttpClient httpClient, IConfiguration configuration)
        {
            _httpClient = httpClient;
            _apiKey = configuration["OmdbApiKey"] ?? "";
        }

        public async Task<MovieDto?> SearchMovie(string title)
        {
            var url = $"https://www.omdbapi.com/?t={Uri.EscapeDataString(title)}&apikey={_apiKey}";
            var response = await _httpClient.GetFromJsonAsync<OmdbResponse>(url);
            if (response == null || response.Response == "False") return null;

            return new MovieDto
            {
                Title = response.Title,
                Year = response.Year,
                Poster = response.Poster,
                Actors = response.Actors,
                Genre = response.Genre,
                ImdbId = response.ImdbID
            };
        }
    }

    public class OmdbResponse
    {
        public string Title { get; set; } = string.Empty;
        public string Year { get; set; } = string.Empty;
        public string Poster { get; set; } = string.Empty;
        public string Actors { get; set; } = string.Empty;
        public string Genre { get; set; } = string.Empty;
        public string ImdbID { get; set; } = string.Empty;
        public string Response { get; set; } = string.Empty;
    }
}