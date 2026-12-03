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
public class PayeeController : ControllerBase
{
    private readonly MiniBankDbContext _db;

    public PayeeController(MiniBankDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<PayeeDto>>> GetAll()
    {
        var account = await GetCurrentAccount();
        if (account == null) return NotFound(new { message = "No account found." });

        var payees = await _db.Payees
            .Where(p => p.AccountId == account.Id)
            .OrderByDescending(p => p.CreatedAt)
            .Select(p => new PayeeDto
            {
                Id = p.Id,
                Name = p.Name,
                AccountNumber = p.AccountNumber,
                BankName = p.BankName
            })
            .ToListAsync();

        return Ok(payees);
    }

    [HttpPost]
    public async Task<ActionResult<PayeeDto>> Create(CreatePayeeRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Name) ||
            string.IsNullOrWhiteSpace(request.AccountNumber) ||
            string.IsNullOrWhiteSpace(request.BankName))
        {
            return BadRequest(new { message = "Name, AccountNumber and BankName are required." });
        }

        var account = await GetCurrentAccount();
        if (account == null) return NotFound(new { message = "No account found." });

        var payee = new Payee
        {
            AccountId = account.Id,
            Name = request.Name.Trim(),
            AccountNumber = request.AccountNumber.Trim(),
            BankName = request.BankName.Trim()
        };
        _db.Payees.Add(payee);
        await _db.SaveChangesAsync();

        return Ok(new PayeeDto
        {
            Id = payee.Id,
            Name = payee.Name,
            AccountNumber = payee.AccountNumber,
            BankName = payee.BankName
        });
    }

    private async Task<Account?> GetCurrentAccount()
    {
        var customerId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        return await _db.Accounts.FirstOrDefaultAsync(a => a.CustomerId == customerId);
    }
}
