using FranchiseApi.Dtos;
using FranchiseApi.Entities;
using FranchiseApi.Services;
using Xunit;

namespace FranchiseApi.Tests;

public class ProductServiceTests
{
    [Fact]
    public async Task UpdateStockAsync_SavesNewStock()
    {
        using var database = new TestDatabase();
        var id = await AddProductAsync(database);

        using var db = database.CreateContext();
        await new ProductService(db).UpdateStockAsync(id, new UpdateStockDto { Stock = 25 });

        using var check = database.CreateContext();
        Assert.Equal(25, Assert.Single(check.Products).Stock);
    }

    [Fact]
    public async Task UpdateStockAsync_ReturnsNull_WhenProductDoesNotExist()
    {
        using var database = new TestDatabase();
        using var db = database.CreateContext();

        Assert.Null(await new ProductService(db).UpdateStockAsync(999, new UpdateStockDto { Stock = 25 }));
    }

    [Fact]
    public async Task DeleteAsync_RemovesProduct()
    {
        using var database = new TestDatabase();
        var id = await AddProductAsync(database);

        using var db = database.CreateContext();
        var deleted = await new ProductService(db).DeleteAsync(id);

        using var check = database.CreateContext();
        Assert.True(deleted);
        Assert.Empty(check.Products);
    }

    // Guarda un producto con su sucursal y su franquicia, y devuelve su Id
    private static async Task<int> AddProductAsync(TestDatabase database)
    {
        using var db = database.CreateContext();
        var product = new Product
        {
            Name = "Hamburguesa",
            Stock = 10,
            Branch = new Branch { Name = "Centro", Franchise = new Franchise { Name = "Burger House" } }
        };
        db.Add(product);
        await db.SaveChangesAsync();
        return product.Id;
    }
}
