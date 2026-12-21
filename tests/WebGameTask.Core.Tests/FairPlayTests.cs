namespace WebGameTask.Core.Tests;

public class FairPlayTests
{
    [Fact]
    public void Verify_WhenNotChanged_ReturnsTrue()
    {
        var fair = new FairPlay();
        var result = fair.CreateCommitment("rock");
        
        Assert.True(fair.Verify(result.Key, "rock", result.Tag));
    }

    [Fact]
    public void Verify_WhenChanged_ReturnsFalse()
    {
        var fair = new FairPlay();
        var result = fair.CreateCommitment("rock");
        
        Assert.False(fair.Verify(result.Key, "paper", result.Tag));
    }
}