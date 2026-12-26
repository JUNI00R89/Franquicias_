namespace FranchiseApi.Entities;

public class Product
{
    public int Id { get; set; }
    public int BranchId { get; set; }                 // clave foránea
    public string Name { get; set; } = string.Empty;
    public int Stock { get; set; }

    public Branch Branch { get; set; } = null!;       // navegación al padre
}