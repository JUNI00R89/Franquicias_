using FranchiseApi.Dtos;
using FranchiseApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace FranchiseApi.Controllers;

[ApiController]
[Route("api/franchises")]
public class FranchisesController : ControllerBase
{
    private readonly FranchiseService _service;

    public FranchisesController(FranchiseService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<List<FranchiseDto>>> GetAll()
    {
        return Ok(await _service.GetAllAsync());
    }

    [HttpPost]
    public async Task<ActionResult<FranchiseDto>> Create(CreateFranchiseDto dto)
    {
        var created = await _service.CreateAsync(dto);
        return StatusCode(StatusCodes.Status201Created, created);
    }
}   