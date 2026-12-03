namespace MiniBank.Api.Models;

public class Transaction
{
    public int Id { get; set; }
    public decimal Amount { get; set; }
    public string Status { get; set; } = "Success";
    public string Type { get; set; } = "Transfer";
    public string? Reference { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public int FromAccountId { get; set; }
    public Account FromAccount { get; set; } = null!;

    public int? PayeeId { get; set; }
    public Payee? Payee { get; set; }
}
