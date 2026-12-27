using FranchiseApi.Data;
using FranchiseApi.Dtos;
using FranchiseApi.Entities;
using Microsoft.EntityFrameworkCore;

namespace FranchiseApi.Services;

public class ProductService
{
    private readonly AppDbContext _db;

    public ProductService(AppDbContext db)
    {
        _db = db;
    }

    // Lista los productos de una sucursal
    public async Task<List<ProductDto>?> GetByBranchAsync(int branchId)
    {
        var exists = await _db.Branches.AnyAsync(b => b.Id == branchId);
        if (!exists) return null;

        return await _db.Products
            .Where(p => p.BranchId == branchId)
            .OrderBy(p => p.Name)
            .Select(p => new ProductDto
            {
                Id = p.Id,
                BranchId = p.BranchId,
                Name = p.Name,
                Stock = p.Stock
            })
            .ToListAsync();
    }

    // Crea un producto dentro de una sucursal
    public async Task<ProductDto?> CreateAsync(int branchId, CreateProductDto dto)
    {
        var exists = await _db.Branches.AnyAsync(b => b.Id == branchId);
        if (!exists) return null;

        var product = new Product
        {
            BranchId = branchId,
            Name = dto.Name.Trim(),
            Stock = dto.Stock
        };

        _db.Products.Add(product);
        await _db.SaveChangesAsync();

        return ToDto(product);
    }

    // Actualiza solo el stock
    public async Task<ProductDto?> UpdateStockAsync(int id, UpdateStockDto dto)
    {
        var product = await _db.Products.FindAsync(id);
        if (product is null) return null;

        product.Stock = dto.Stock!.Value;
        await _db.SaveChangesAsync();

        return ToDto(product);
    }

    // Devuelve false si el producto no existe
    public async Task<bool> DeleteAsync(int id)
    {
        var product = await _db.Products.FindAsync(id);
        if (product is null) return false;

        _db.Products.Remove(product);    // lo marca para borrar
        await _db.SaveChangesAsync();    // aquí se ejecuta el DELETE

        return true;
    }

    // Convierte la entidad en DTO, para no repetir código
    private static ProductDto ToDto(Product product) => new()
    {
        Id = product.Id,
        BranchId = product.BranchId,
        Name = product.Name,
        Stock = product.Stock
    };
}
