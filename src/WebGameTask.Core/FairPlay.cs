using System.Security.Cryptography;
using System.Text;

namespace WebGameTask.Core;

public class FairPlay
{
    public FairPlayCommitmentResult CreateCommitment(string moveName)
    {
        var key = RandomNumberGenerator.GetBytes(32);
        var data = Encoding.UTF8.GetBytes(moveName);
        var tag = HMACSHA256.HashData(key, data);
        
        var hexTag = Convert.ToHexStringLower(tag);
        var hexKey = Convert.ToHexStringLower(key);
        return new FairPlayCommitmentResult(hexKey, hexTag);
    }

    public bool Verify(string key, string moveName, string hmac)
    {
        if (!CheckHex(key) || !CheckHex(hmac)) { return false; }
        
        var keyByte = Convert.FromHexString(key);
        var moveByte = Encoding.UTF8.GetBytes(moveName);
        var hmacByte = Convert.FromHexString(hmac);
        var tag = HMACSHA256.HashData(keyByte, moveByte);
        
        return CryptographicOperations.FixedTimeEquals(tag, hmacByte);
    }

    private bool CheckHex(string value)
    {
        var isHex = !string.IsNullOrWhiteSpace(value) &&
                    value.All(Uri.IsHexDigit);
        return value.Length % 2 == 0 && isHex;
    }
}