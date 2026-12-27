using FranchiseApi.Data;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;

namespace FranchiseApi.Tests;

// Base de datos SQLite en memoria: cada prueba crea la suya, vacía
public sealed class TestDatabase : IDisposable
{
    private readonly SqliteConnection _connection = new("DataSource=:memory:");

    public TestDatabase()
    {
        _connection.Open();   // la base existe mientras la conexión siga abierta
        using var db = CreateContext();
        db.Database.EnsureCreated();
    }

    // Un contexto nuevo obliga a leer lo que se guardó de verdad
    public AppDbContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseSqlite(_connection)
            .Options;

        return new AppDbContext(options);
    }

    public void Dispose() => _connection.Dispose();
}
