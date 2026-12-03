namespace MiniBank.Api.DTOs;

public class TransferResultDto
{
    public int TransactionId { get; set; }
    public decimal Amount { get; set; }
    public string Status { get; set; } = string.Empty;
    public string? Reference { get; set; }
    public decimal NewBalance { get; set; }
    public DateTime CreatedAt { get; set; }
}
