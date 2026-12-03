namespace MiniBank.Api.DTOs;

public class TransactionDto
{
    public int Id { get; set; }
    public decimal Amount { get; set; }
    public string Status { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty;
    public string? Reference { get; set; }
    public string? PayeeName { get; set; }
    public DateTime CreatedAt { get; set; }
}
