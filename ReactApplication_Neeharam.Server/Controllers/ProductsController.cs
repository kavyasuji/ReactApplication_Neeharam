/*
using Microsoft.AspNetCore.Mvc;

namespace ReactApplication_Neeharam.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetProducts()
        {
            return Ok("NEEHARAM Products API is working");
        }
    }
}*/
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ReactApplication_Neeharam.Server.Data;
using ReactApplication_Neeharam.Server.Models;

namespace ReactApplication_Neeharam.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        private readonly NeeharamDbContext _context;

        public ProductsController(NeeharamDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Product>>> GetProducts()
        {
            return await _context.Products.ToListAsync();
        }
    }
}