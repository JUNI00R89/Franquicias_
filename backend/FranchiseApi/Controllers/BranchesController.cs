using FranchiseApi.Dtos;
using FranchiseApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace FranchiseApi.Controllers;

[ApiController]
[Route("api/franchises/{franchiseId:int}/branches")]
public class BranchesController : ControllerBase
{
    private readonly BranchService _service;

    public BranchesController(BranchService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<List<BranchDto>>> GetByFranchise(int franchiseId)
    {
        var branches = await _service.GetByFranchiseAsync(franchiseId);

        if (branches is null)
            return Problem(statusCode: 404, title: "Franchise not found.");

        return Ok(branches);
    }

    [HttpPost]
    public async Task<ActionResult<BranchDto>> Create(int franchiseId, CreateBranchDto dto)
    {
        var created = await _service.CreateAsync(franchiseId, dto);

        if (created is null)
            return Problem(statusCode: 404, title: "Franchise not found.");

        return StatusCode(StatusCodes.Status201Created, created);
    }
}