using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;

var b=WebApplication.CreateBuilder(args);
    b.Services.AddControllers();
var a=b.Build();
    a.UseDefaultFiles();
    a.UseStaticFiles();
    a.MapControllers();
    a.Run();