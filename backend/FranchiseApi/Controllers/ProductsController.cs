using FranchiseApi.Dtos;
using FranchiseApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace FranchiseApi.Controllers;

[ApiController]
[Route("api")]
public class ProductsController : ControllerBase
{
    private readonly ProductService _service;

    public ProductsController(ProductService service)
    {
        _service = service;
    }

    [HttpGet("branches/{branchId:int}/products")]
    public async Task<ActionResult<List<ProductDto>>> GetByBranch(int branchId)
    {
        var products = await _service.GetByBranchAsync(branchId);

        if (products is null)
            return Problem(statusCode: 404, title: "Branch not found.");

        return Ok(products);
    }

    [HttpPost("branches/{branchId:int}/products")]
    public async Task<ActionResult<ProductDto>> Create(int branchId, CreateProductDto dto)
    {
        var created = await _service.CreateAsync(branchId, dto);

        if (created is null)
            return Problem(statusCode: 404, title: "Branch not found.");

        return StatusCode(StatusCodes.Status201Created, created);
    }

    [HttpPatch("products/{id:int}/stock")]
    public async Task<ActionResult<ProductDto>> UpdateStock(int id, UpdateStockDto dto)
    {
        var updated = await _service.UpdateStockAsync(id, dto);

        if (updated is null)
            return Problem(statusCode: 404, title: "Product not found.");

        return Ok(updated);
    }

    [HttpDelete("products/{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _service.DeleteAsync(id);

        if (!deleted)
            return Problem(statusCode: 404, title: "Product not found.");

        return NoContent();   // 204: borrado, sin nada que devolver
    }
}
