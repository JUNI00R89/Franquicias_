using FranchiseApi.Data;
using FranchiseApi.Dtos;
using FranchiseApi.Entities;
using Microsoft.EntityFrameworkCore;

namespace FranchiseApi.Services;

public class BranchService
{
    private readonly AppDbContext _db;

    public BranchService(AppDbContext db)
    {
        _db = db;
    }

    // Lista las sucursales de UNA franquicia
    public async Task<List<BranchDto>?> GetByFranchiseAsync(int franchiseId)
    {
        // ¿Existe la franquicia? Si no, devolvemos null
        var exists = await _db.Franchises.AnyAsync(f => f.Id == franchiseId);
        if (!exists) return null;

        return await _db.Branches
            .Where(b => b.FranchiseId == franchiseId)   // solo las suyas
            .OrderBy(b => b.Name)
            .Select(b => new BranchDto { Id = b.Id, FranchiseId = b.FranchiseId, Name = b.Name })
            .ToListAsync();
    }

    // Crea una sucursal dentro de una franquicia
    public async Task<BranchDto?> CreateAsync(int franchiseId, CreateBranchDto dto)
    {
        var exists = await _db.Franchises.AnyAsync(f => f.Id == franchiseId);
        if (!exists) return null;

        var branch = new Branch { FranchiseId = franchiseId, Name = dto.Name.Trim() };

        _db.Branches.Add(branch);
        await _db.SaveChangesAsync();

        return new BranchDto { Id = branch.Id, FranchiseId = branch.FranchiseId, Name = branch.Name };
    }
}