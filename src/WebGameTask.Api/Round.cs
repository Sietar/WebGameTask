namespace WebGameTask.Api;

public record Round(IReadOnlyList<string> PossibleVariants, int ComputerPosition, string Key);