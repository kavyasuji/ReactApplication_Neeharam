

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
        public async Task<IActionResult> GetProducts(
            int pageNumber = 1,
            int pageSize = 8,
            string? category = null)
        {
            // Make sure page number is valid
            if (pageNumber < 1)
                pageNumber = 1;

            // Make sure page size is valid
            if (pageSize < 1)
                pageSize = 8;

            // Start with all products
            var query = _context.Products.AsQueryable();

            // Filter by category if a category was provided
            if (!string.IsNullOrWhiteSpace(category))
            {
                query = query.Where(p =>
                    p.Category != null &&
                    p.Category.ToLower() == category.ToLower());
            }

            // Get total products after category filtering
            var totalProducts = await query.CountAsync();

            // Get products for the requested page
            var products = await query
                .OrderBy(p => p.ProductId)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            // Calculate total pages
            var totalPages = (int)Math.Ceiling(
                (double)totalProducts / pageSize
            );

            return Ok(new
            {
                products,
                totalProducts,
                pageNumber,
                pageSize,
                totalPages,
                category
            });
        }
    }
}