using System.ComponentModel.DataAnnotations;

namespace FranchiseApi.Dtos;

public class CreateFranchiseDto
{
    [Required(ErrorMessage = "Name is required.")]
    [MaxLength(100, ErrorMessage = "Name cannot exceed 100 characters.")]
    public string Name { get; set; } = string.Empty;
}

public class FranchiseDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
}