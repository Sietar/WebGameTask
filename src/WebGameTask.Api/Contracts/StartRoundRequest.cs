namespace WebGameTask.Api.Contracts;

public record StartRoundRequest(IReadOnlyList<string> PossibleVariants);