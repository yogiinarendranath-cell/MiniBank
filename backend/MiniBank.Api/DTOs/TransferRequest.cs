namespace MiniBank.Api.DTOs;

public class TransferRequest
{
    public int PayeeId { get; set; }
    public decimal Amount { get; set; }
    public string? Reference { get; set; }
}
