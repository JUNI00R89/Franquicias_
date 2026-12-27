using FranchiseApi.Services;
using FranchiseApi.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);


builder.Services.AddScoped<FranchiseService>();
builder.Services.AddScoped<BranchService>();
builder.Services.AddScoped<ProductService>();
builder.Services.AddProblemDetails();

// 1. Registro de servicios
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();
app.UseExceptionHandler(); // errores 500 en JSON, sin stack trace
// 2. Cómo se procesa cada petición
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();