using System.Text.Json.Serialization;
using Microsoft.Extensions.Caching.Memory;
using WebGameTask.Api;
using WebGameTask.Api.Contracts;
using WebGameTask.Core;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddMemoryCache();
builder.Services.AddExceptionHandler<ApiExceptionHandler>();
builder.Services.AddProblemDetails();
builder.Services.ConfigureHttpJsonOptions(opt => opt.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
var app = builder.Build();
app.UseExceptionHandler();
app.UseStaticFiles();

app.MapPost("/api/rounds", (StartRoundRequest request, IMemoryCache cache) =>
{
    var roundId = Guid.NewGuid();
    var engine = new GameEngine(request.PossibleVariants);
    var fair = new FairPlay();
    var computerPos = engine.ChooseComputerMovePos();
    var computerChoice = engine.PossibleVariants[computerPos];
    var commitment = fair.CreateCommitment(computerChoice);
    var round = new Round(engine.PossibleVariants, computerPos, commitment.Key);
    cache.Set(roundId, round, TimeSpan.FromMinutes(10));
    return Results.Ok(new StartRoundResponse(roundId, commitment.Tag));
});

app.MapPost("/api/rounds/{roundId:guid}/play", (Guid roundId, PlayRoundRequest request, IMemoryCache cache) =>
{
    if (!cache.TryGetValue(roundId, out Round? round)) return Results.NotFound();
    var computerChosenVar = round.PossibleVariants[round.ComputerPosition];
    var engine = new GameEngine(round.PossibleVariants);
    var roundResultStatus = engine.ResolveWinner(request.PlayerPosition, round.ComputerPosition);
    cache.Remove(roundId);
    return Results.Ok(new PlayRoundResponse(computerChosenVar, round.Key, roundResultStatus));
});
app.MapFallbackToFile("index.html");
app.Run();