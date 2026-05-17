using System.Security.Claims;
using FilmLog.API.Controllers;
using FilmLog_API.DTOs;
using FilmLog_API.Interfaces;
using FilmLog_API.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Moq;
using Xunit;

namespace FilmLog_API.Tests
{
    public class WatchedControllerTests
    {
        private static WatchedController BuildController(
            Mock<IWatchedRepository> watchedRepo,
            Mock<IWatchlistRepository> watchlistRepo,
            int userId = 1)
        {
            var controller = new WatchedController(watchedRepo.Object, watchlistRepo.Object);

            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, userId.ToString()),
                new Claim(ClaimTypes.Email, "test@test.com")
            };
            var identity = new ClaimsIdentity(claims, "TestAuth");
            var user = new ClaimsPrincipal(identity);

            controller.ControllerContext = new ControllerContext
            {
                HttpContext = new DefaultHttpContext { User = user }
            };

            return controller;
        }

        [Fact]
        public async Task GetWatched_ReturnsOk_WithWatchedList()
        {
            var watchedRepo = new Mock<IWatchedRepository>();
            var watchlistRepo = new Mock<IWatchlistRepository>();

            var sampleList = new List<WatchedItem>
            {
                new WatchedItem { Id = 1, Title = "Inception", Year = "2010", Genre = "Sci-Fi", TimesWatched = 2, UserId = 1 }
            };
            watchedRepo.Setup(r => r.GetWatched(1)).ReturnsAsync(sampleList);

            var controller = BuildController(watchedRepo, watchlistRepo);

            var result = await controller.GetWatched();

            var okResult = Assert.IsType<OkObjectResult>(result);
            Assert.Equal(200, okResult.StatusCode);
            var returned = Assert.IsAssignableFrom<List<WatchedItem>>(okResult.Value);
            Assert.Single(returned);
            Assert.Equal("Inception", returned[0].Title);
        }

        [Fact]
        public async Task UpdateWatched_ReturnsNotFound_WhenMovieDoesNotExist()
        {
            var watchedRepo = new Mock<IWatchedRepository>();
            var watchlistRepo = new Mock<IWatchlistRepository>();

            watchedRepo.Setup(r => r.GetById(999, 1)).ReturnsAsync((WatchedItem?)null);

            var controller = BuildController(watchedRepo, watchlistRepo);

            var result = await controller.UpdateWatched(999);

            var notFound = Assert.IsType<NotFoundObjectResult>(result);
            Assert.Equal(404, notFound.StatusCode);
        }
    }
}
