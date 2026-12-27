using FranchiseApi.Dtos;
using FranchiseApi.Entities;
using FranchiseApi.Services;
using Xunit;

namespace FranchiseApi.Tests;

public class FranchiseServiceTests
{
    [Fact]
    public async Task CreateAsync_TrimsNameAndSavesFranchise()
    {
        using var database = new TestDatabase();
        using var db = database.CreateContext();

        await new FranchiseService(db).CreateAsync(new CreateFranchiseDto { Name = "  Burger House  " });

        using var check = database.CreateContext();
        Assert.Equal("Burger House", Assert.Single(check.Franchises).Name);
    }

    [Fact]
    public async Task GetReportAsync_CalculatesTotalsPerBranch()
    {
        using var database = new TestDatabase();
        using var db = database.CreateContext();
        var franchise = new Franchise
        {
            Name = "Burger House",
            Branches =
            {
                new Branch
                {
                    Name = "Centro",
                    Products =
                    {
                        new Product { Name = "Hamburguesa", Stock = 20 },
                        new Product { Name = "Papas", Stock = 5 },      // justo en el límite
                        new Product { Name = "Malteada", Stock = 6 }    // justo por encima
                    }
                },
                new Branch { Name = "Norte" }   // sin productos
            }
        };
        db.Add(franchise);
        await db.SaveChangesAsync();

        var report = await new FranchiseService(db).GetReportAsync(franchise.Id);

        Assert.NotNull(report);
        Assert.Collection(report.Branches,
            centro =>
            {
                Assert.Equal(3, centro.ProductCount);
                Assert.Equal(31, centro.TotalUnits);
                Assert.Equal(1, centro.ToRestock);
            },
            norte => Assert.Equal(0, norte.TotalUnits));
    }

    [Fact]
    public async Task GetReportAsync_ReturnsNull_WhenFranchiseDoesNotExist()
    {
        using var database = new TestDatabase();
        using var db = database.CreateContext();

        Assert.Null(await new FranchiseService(db).GetReportAsync(999));
    }
}
