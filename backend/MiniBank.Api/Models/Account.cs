namespace MiniBank.Api.Models;

public class Account
{
    public int Id { get; set; }
    public string AccountNumber { get; set; } = string.Empty;
    public decimal Balance { get; set; }
    public string Currency { get; set; } = "INR";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public int CustomerId { get; set; }
    public Customer Customer { get; set; } = null!;

    public ICollection<Payee> Payees { get; set; } = new List<Payee>();
    public ICollection<Transaction> Transactions { get; set; } = new List<Transaction>();
}
