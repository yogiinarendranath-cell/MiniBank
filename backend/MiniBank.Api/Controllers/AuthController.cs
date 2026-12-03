using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MiniBank.Api.Data;
using MiniBank.Api.DTOs;
using MiniBank.Api.Models;
using MiniBank.Api.Services;

namespace MiniBank.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly MiniBankDbContext _db;
    private readonly TokenService _tokenService;

    public AuthController(MiniBankDbContext db, TokenService tokenService)
    {
        _db = db;
        _tokenService = tokenService;
    }

    [HttpPost("register")]
    public async Task<ActionResult<AuthResponse>> Register(RegisterRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email) ||
            string.IsNullOrWhiteSpace(request.Password) ||
            string.IsNullOrWhiteSpace(request.FullName))
        {
            return BadRequest(new { message = "FullName, Email and Password are required." });
        }

        if (request.Password.Length < 6)
        {
            return BadRequest(new { message = "Password must be at least 6 characters." });
        }

        var normalizedEmail = request.Email.Trim().ToLowerInvariant();
        if (await _db.Customers.AnyAsync(c => c.Email == normalizedEmail))
        {
            return Conflict(new { message = "Email already registered." });
        }

        var customer = new Customer
        {
            FullName = request.FullName.Trim(),
            Email = normalizedEmail,
            PasswordHash = PasswordService.Hash(request.Password)
        };
        _db.Customers.Add(customer);
        await _db.SaveChangesAsync();

        var account = new Account
        {
            CustomerId = customer.Id,
            AccountNumber = GenerateAccountNumber(),
            Balance = request.InitialBalance > 0 ? request.InitialBalance : 1000m,
            Currency = "INR"
        };
        _db.Accounts.Add(account);
        await _db.SaveChangesAsync();

        var (token, expiresAt) = _tokenService.CreateToken(customer);
        return Ok(new AuthResponse
        {
            Token = token,
            Email = customer.Email,
            FullName = customer.FullName,
            ExpiresAt = expiresAt
        });
    }

    [HttpPost("login")]
    public async Task<ActionResult<AuthResponse>> Login(LoginRequest request)
    {
        var normalizedEmail = request.Email.Trim().ToLowerInvariant();
        var customer = await _db.Customers.FirstOrDefaultAsync(c => c.Email == normalizedEmail);

        if (customer == null || !PasswordService.Verify(request.Password, customer.PasswordHash))
        {
            return Unauthorized(new { message = "Invalid email or password." });
        }

        var (token, expiresAt) = _tokenService.CreateToken(customer);
        return Ok(new AuthResponse
        {
            Token = token,
            Email = customer.Email,
            FullName = customer.FullName,
            ExpiresAt = expiresAt
        });
    }

    private static string GenerateAccountNumber()
    {
        // 12-digit account number, safe and unique enough for hackathon
        var random = new Random();
        var digits = string.Concat(Enumerable.Range(0, 12).Select(_ => random.Next(0, 10)));
        return digits;
    }
}
