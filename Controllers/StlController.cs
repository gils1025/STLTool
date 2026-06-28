using Microsoft.AspNetCore.Mvc;

[ApiController]
public class StlController:ControllerBase
{
    [HttpGet("/api/stl/list")] 
    public IActionResult List()
    {
        var retVal = Ok(new[] { "sample.stl" });
        return retVal;
    } 
}