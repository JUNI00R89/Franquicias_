using System.ComponentModel.DataAnnotations;

namespace FranchiseApi.Dtos;

public class CreateBranchDto
{
    [Required(ErrorMessage = "Name is required.")]
    [MaxLength(100, ErrorMessage = "Name cannot exceed 100 characters.")]
    public string Name { get; set; } = string.Empty;
}

public class BranchDto
{
    public int Id { get; set; }
    public int FranchiseId { get; set; }   // nuevo: a qué franquicia pertenece
    public string Name { get; set; } = string.Empty;
}