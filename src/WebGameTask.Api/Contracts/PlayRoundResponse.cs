using WebGameTask.Core;

namespace WebGameTask.Api.Contracts;

public record PlayRoundResponse(string ComputerChosenVar, string Key, GameResult Result);