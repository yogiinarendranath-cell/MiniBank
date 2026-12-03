using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MiniBank.Api.Data;
using MiniBank.Api.DTOs;

namespace MiniBank.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class TransactionController : ControllerBase
{
    private readonly MiniBankDbContext _db;

    public TransactionController(MiniBankDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<TransactionDto>>> GetHistory()
    {
        var customerId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var account = await _db.Accounts.FirstOrDefaultAsync(a => a.CustomerId == customerId);
        if (account == null) return NotFound(new { message = "No account found." });

        var transactions = await _db.Transactions
            .Include(t => t.Payee)
            .Where(t => t.FromAccountId == account.Id)
            .OrderByDescending(t => t.CreatedAt)
            .Select(t => new TransactionDto
            {
                Id = t.Id,
                Amount = t.Amount,
                Status = t.Status,
                Type = t.Type,
                Reference = t.Reference,
                PayeeName = t.Payee != null ? t.Payee.Name : null,
                CreatedAt = t.CreatedAt
            })
            .ToListAsync();

        return Ok(transactions);
    }
}
