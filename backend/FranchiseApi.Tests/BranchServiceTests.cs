using FranchiseApi.Dtos;
using FranchiseApi.Entities;
using FranchiseApi.Services;
using Xunit;

namespace FranchiseApi.Tests;

public class BranchServiceTests
{
    [Fact]
    public async Task CreateAsync_ReturnsNullAndSavesNothing_WhenFranchiseDoesNotExist()
    {
        using var database = new TestDatabase();
        using var db = database.CreateContext();

        var result = await new BranchService(db).CreateAsync(999, new CreateBranchDto { Name = "Centro" });

        Assert.Null(result);
        Assert.Empty(db.Branches);
    }

    [Fact]
    public async Task GetByFranchiseAsync_ReturnsOnlyItsOwnBranches()
    {
        using var database = new TestDatabase();
        using var db = database.CreateContext();
        var burger = new Franchise { Name = "Burger House", Branches = { new Branch { Name = "Centro" } } };
        var pizza = new Franchise { Name = "Pizza Norte", Branches = { new Branch { Name = "Aeropuerto" } } };
        db.AddRange(burger, pizza);
        await db.SaveChangesAsync();

        var branches = await new BranchService(db).GetByFranchiseAsync(burger.Id);

        Assert.NotNull(branches);
        Assert.Equal("Centro", Assert.Single(branches).Name);
    }
}
