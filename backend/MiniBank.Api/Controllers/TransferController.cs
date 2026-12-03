using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MiniBank.Api.Data;
using MiniBank.Api.DTOs;
using MiniBank.Api.Models;

namespace MiniBank.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class TransferController : ControllerBase
{
    private readonly MiniBankDbContext _db;

    public TransferController(MiniBankDbContext db)
    {
        _db = db;
    }

    [HttpPost]
    public async Task<ActionResult<TransferResultDto>> Transfer(TransferRequest request)
    {
        // --- 1. Basic validation ---
        if (request.Amount <= 0)
            return BadRequest(new { message = "Amount must be greater than zero." });

        // --- 2. Load the current user's account ---
        var customerId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var account = await _db.Accounts.FirstOrDefaultAsync(a => a.CustomerId == customerId);
        if (account == null) return NotFound(new { message = "No account found." });

        // --- 3. Load the payee AND make sure it belongs to THIS account ---
        var payee = await _db.Payees
            .FirstOrDefaultAsync(p => p.Id == request.PayeeId && p.AccountId == account.Id);
        if (payee == null)
            return NotFound(new { message = "Payee not found for your account." });

        // --- 4. Balance check ---
        if (account.Balance < request.Amount)
            return BadRequest(new { message = $"Insufficient balance. Available: {account.Balance:F2}" });

        // --- 5. ATOMIC TRANSFER: wrap debit + transaction record in one DB transaction ---
        //     If SaveChanges fails, BOTH changes roll back. No partial transfers.
        using var transaction = await _db.Database.BeginTransactionAsync();
        try
        {
            account.Balance -= request.Amount;

            var tx = new Transaction
            {
                FromAccountId = account.Id,
                PayeeId = payee.Id,
                Amount = request.Amount,
                Status = "Success",
                Type = "Transfer",
                Reference = request.Reference ?? $"TX-{Guid.NewGuid():N}".Substring(0, 18)
            };
            _db.Transactions.Add(tx);

            await _db.SaveChangesAsync();
            await transaction.CommitAsync();

            return Ok(new TransferResultDto
            {
                TransactionId = tx.Id,
                Amount = tx.Amount,
                Status = tx.Status,
                Reference = tx.Reference,
                NewBalance = account.Balance,
                CreatedAt = tx.CreatedAt
            });
        }
        catch (Exception ex)
        {
            await transaction.RollbackAsync();
            return StatusCode(500, new { message = "Transfer failed.", detail = ex.Message });
        }
    }
}
