using System.ComponentModel.DataAnnotations;

namespace FranchiseApi.Dtos;

// Lo que llega al crear un producto
public class CreateProductDto
{
    [Required(ErrorMessage = "Name is required.")]
    [MaxLength(100, ErrorMessage = "Name cannot exceed 100 characters.")]
    public string Name { get; set; } = string.Empty;

    [Range(0, int.MaxValue, ErrorMessage = "Stock cannot be negative.")]
    public int Stock { get; set; }
}

// Lo que llega al actualizar el stock
public class UpdateStockDto
{
    [Required(ErrorMessage = "Stock is required.")]
    [Range(0, int.MaxValue, ErrorMessage = "Stock cannot be negative.")]
    public int? Stock { get; set; }
}

// Lo que responde la API
public class ProductDto
{
    public int Id { get; set; }
    public int BranchId { get; set; }
    public string Name { get; set; } = string.Empty;
    public int Stock { get; set; }
}   