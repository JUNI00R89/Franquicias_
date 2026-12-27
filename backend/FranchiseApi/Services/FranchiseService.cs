using FranchiseApi.Data;
using FranchiseApi.Dtos;
using FranchiseApi.Entities;
using Microsoft.EntityFrameworkCore;

namespace FranchiseApi.Services;

public class FranchiseService
{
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
}