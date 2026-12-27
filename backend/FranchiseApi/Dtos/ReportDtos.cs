namespace FranchiseApi.Dtos;

// Resumen del stock de una franquicia, sucursal por sucursal
public class FranchiseReportDto
{
    public string FranchiseName { get; set; } = string.Empty;
    public List<BranchReportDto> Branches { get; set; } = new();
}

public class BranchReportDto
{
    public int BranchId { get; set; }
    public string BranchName { get; set; } = string.Empty;
    public int ProductCount { get; set; }
    public int TotalUnits { get; set; }
    public int ToRestock { get; set; }
}
