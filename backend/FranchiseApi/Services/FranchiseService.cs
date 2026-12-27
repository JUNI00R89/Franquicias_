using FranchiseApi.Data;
using FranchiseApi.Dtos;
using FranchiseApi.Entities;
using Microsoft.EntityFrameworkCore;

namespace FranchiseApi.Services;

public class FranchiseService
{
    // Con esta cantidad o menos, un producto cuenta como "por reponer"
    private const int LowStockLimit = 5;

    private readonly AppDbContext _db;

    public FranchiseService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<List<FranchiseDto>> GetAllAsync()
    {
        return await _db.Franchises
            .OrderBy(f => f.Name)
            .Select(f => new FranchiseDto { Id = f.Id, Name = f.Name })
            .ToListAsync();
    }

    public async Task<FranchiseDto> CreateAsync(CreateFranchiseDto dto)
    {
        var franchise = new Franchise { Name = dto.Name.Trim() };

        _db.Franchises.Add(franchise);   // la marca para insertar
        await _db.SaveChangesAsync();    // aquí se ejecuta el INSERT

        return new FranchiseDto { Id = franchise.Id, Name = franchise.Name };
    }

    // Los cálculos los hace SQL Server en una sola consulta
    public async Task<FranchiseReportDto?> GetReportAsync(int franchiseId)
    {
        return await _db.Franchises
            .Where(f => f.Id == franchiseId)
            .Select(f => new FranchiseReportDto
            {
                FranchiseName = f.Name,
                Branches = f.Branches
                    .OrderBy(b => b.Name)
                    .Select(b => new BranchReportDto
                    {
                        BranchId = b.Id,
                        BranchName = b.Name,
                        ProductCount = b.Products.Count(),
                        TotalUnits = b.Products.Sum(p => p.Stock),
                        ToRestock = b.Products.Count(p => p.Stock <= LowStockLimit)
                    })
                    .ToList()
            })
            .FirstOrDefaultAsync();   // null si la franquicia no existe
    }
}
