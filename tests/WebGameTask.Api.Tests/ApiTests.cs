using System.Net.Http.Json;
using WebGameTask.Api.Contracts;
using Microsoft.AspNetCore.Mvc.Testing;
using WebGameTask.Core;

namespace WebGameTask.Api.Tests;

public class RoundsApiTests(WebApplicationFactory<Program> factory)
    : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _http = factory.CreateClient();

    [Fact]
    public async Task PostRounds_WhenValid_ReturnsHmac()
    {
        var response = await _http.PostAsJsonAsync("/api/rounds",
            new StartRoundRequest(["Rock", "Paper", "Scissors"]));

        response.EnsureSuccessStatusCode();
        var body = await response.Content.ReadFromJsonAsync<StartRoundResponse>();
        Assert.NotNull(body);
        Assert.Matches("^[0-9a-f]{64}$", body.Hmac);
        Assert.NotEqual(Guid.Empty, body.RoundId);
    }

    [Fact]
    public async Task PostPlayRounds_WhenValid_ResultVerified()
    {
        var startRoundResponse = await _http.PostAsJsonAsync("/api/rounds",
            new StartRoundRequest(["Rock", "Paper", "Scissors"]));
        startRoundResponse.EnsureSuccessStatusCode();
        var startRoundBody = await startRoundResponse.Content.ReadFromJsonAsync<StartRoundResponse>();
        Assert.NotNull(startRoundBody);
        
        var playRoundResponse = await _http.PostAsJsonAsync($"/api/rounds/{startRoundBody.RoundId}/play",
            new PlayRoundRequest(1));
        playRoundResponse.EnsureSuccessStatusCode();
        var playRoundBody = await playRoundResponse.Content.ReadFromJsonAsync<PlayRoundResponse>();
        Assert.NotNull(playRoundBody);

        var fair = new FairPlay();
        var verified = fair.Verify(playRoundBody.Key, playRoundBody.ComputerChosenVar, startRoundBody.Hmac);
        
        Assert.True(verified);
    }
}