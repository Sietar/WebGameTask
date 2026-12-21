
namespace WebGameTask.Core.Tests;

public class GameEngineTests
{
    [Theory]
    [InlineData("Rock", "Paper", "Scissors")]
    [InlineData("A", "B", "C", "D", "E")]
    public void Constructor_WhenValid_AssignsProperties(params string[] vars)
    {
        var engine = new GameEngine([.. vars]);
        Assert.Equal(vars.Length, engine.NumberPossibleChoices);
    }
    
    [Fact]
    public void Constructor_WhenLessThenThree_Throws()
    {
        Assert.Throws<DomainException>(() => new GameEngine(["Rock", "Paper"]));
    }

    [Fact]
    public void Constructor_WhenEven_Throws()
    {
        Assert.Throws<DomainException>(() => new GameEngine(["Rock", "Paper", "Scissors", "Bottle"]));
    }
    
    [Fact]
    public void ResolveWinner_WhenPlayerBeatsWithThreeElems_PlayerWins()
    {
        var engine = new GameEngine(["Rock", "Paper", "Scissors"]);
        var result = engine.ResolveWinner(2, 1);
        Assert.Equal(GameResult.Win, result);
    }

    [Fact]
    public void ResolveWinner_WhenPlayerBeats_PlayerWins()
    {
        var engine = new GameEngine(["Rock", "Paper", "Scissors", "Bottle", "Dirt"]);
        var result = engine.ResolveWinner(0, 4);
        Assert.Equal(GameResult.Win, result);
    }
    
    [Fact]
    public void ResolveWinner_WhenComputerBeats_PlayerLoses()
    {
        var engine = new GameEngine(["Rock", "Paper", "Scissors", "Bottle", "Dirt"]);
        var result = engine.ResolveWinner(4, 0);
        Assert.Equal(GameResult.Lose, result);
    }
    
    [Fact]
    public void ResolveWinner_WhenEqual_ResolvesDraw()
    {
        var engine = new GameEngine(["Rock", "Paper", "Scissors", "Bottle", "Dirt"]);
        var result = engine.ResolveWinner(1, 1);
        Assert.Equal(GameResult.Draw, result);
    }
}