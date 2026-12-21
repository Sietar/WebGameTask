using System.Security.Cryptography;

namespace WebGameTask.Core;

public class GameEngine
{
    private readonly List<string> _possibleVariants;
    public IReadOnlyList<string> PossibleVariants => _possibleVariants;
    public int NumberPossibleChoices => _possibleVariants.Count;

    public GameEngine(IReadOnlyList<string> vars)
    {
        if (vars is null || vars.Count == 0) { throw new DomainException("No variants provided."); }
        if (vars.Count < 3) { throw new DomainException("Minimum 3 choices are allowed."); }
        if (vars.Count % 2 == 0) { throw new DomainException("Possible choices must be an odd number."); }
        var hasEmptyVars = vars.Any(string.IsNullOrEmpty);
        if (hasEmptyVars) { throw new DomainException("No variant can be empty."); }
        var isUnique = vars.Distinct().Count() == vars.Count;
        if (!isUnique) { throw new DomainException("All elements in the list must be unique."); }
        _possibleVariants = [.. vars];
    }

    public GameResult ResolveWinner(int playerChosenPos, int computerChosenPos)
    {
        EnsureCorrectChoices(playerChosenPos, computerChosenPos);
        var distance = (playerChosenPos - computerChosenPos + NumberPossibleChoices) % NumberPossibleChoices;
        if (distance == 0) { return GameResult.Draw; }
        return distance <= NumberPossibleChoices / 2 ? GameResult.Win : GameResult.Lose;
    }

    public int ChooseComputerMovePos()
    {
        return RandomNumberGenerator.GetInt32(NumberPossibleChoices);
    }

    private void EnsureCorrectChoices(int playerChosenPos, int computerChosenPos)
    {
        if (playerChosenPos < 0) { throw new DomainException("Player choice can't be negative."); }
        if (computerChosenPos < 0) { throw new DomainException("Computer choice can't be negative."); }
        if (playerChosenPos >= NumberPossibleChoices) { throw new DomainException("Player choice is greater than possible choices."); }
        if (computerChosenPos >= NumberPossibleChoices) { throw new DomainException("Computer choice is greater than possible choices."); }
    }
}