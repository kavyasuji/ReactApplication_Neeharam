
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ReactApplication_Neeharam.Server.Data;
using ReactApplication_Neeharam.Server.Models;
using ReactApplication_Neeharam.Server.Services;

namespace ReactApplication_Neeharam.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController : ControllerBase
    {
        private readonly NeeharamDbContext _context;
        private readonly EmailService _emailService;

        public OrdersController(
            NeeharamDbContext context,
            EmailService emailService)
        {
            _context = context;
            _emailService = emailService;
        }

        /*[HttpPost]
        public async Task<IActionResult> CreateOrder(Order order)
        {
            if (order == null || order.OrderItems == null || !order.OrderItems.Any())
            {
                return BadRequest("Order must contain at least one item.");
            }

            order.OrderDate = DateTime.UtcNow;
            order.OrderStatus = "Placed";

            foreach (var item in order.OrderItems)
            {
                item.SubTotal = item.Price * item.Quantity;
            }

            order.TotalAmount = order.OrderItems.Sum(item => item.SubTotal);

            // Save order to database
            _context.Orders.Add(order);

            await _context.SaveChangesAsync();

            // Send order confirmation email
            try
            {
                await _emailService.SendOrderConfirmationAsync(order);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Email sending failed: {ex.Message}");
            }

            return Ok(new
            {
                message = "Order placed successfully",
                orderId = order.OrderId
            });
        }

        [HttpGet]
        public async Task<IActionResult> GetOrders()
        {
            var orders = await _context.Orders
                .Include(o => o.OrderItems)
                .OrderByDescending(o => o.OrderDate)
                .ToListAsync();

            return Ok(orders);
        }

        // UPDATE ORDER STATUS
        [HttpPut("{id}/status")]
        public async Task<IActionResult> UpdateOrderStatus(
            int id,
            [FromBody] string status)
        {
            var order = await _context.Orders.FindAsync(id);

            if (order == null)
            {
                return NotFound("Order not found.");
            }

            var allowedStatuses = new[]
            {
                "Placed",
                "Confirmed",
                "Shipped",
                "Delivered",
                "Cancelled"
            };

            if (!allowedStatuses.Contains(status))
            {
                return BadRequest("Invalid order status.");
            }

            order.OrderStatus = status;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Order status updated successfully",
                orderId = order.OrderId,
                status = order.OrderStatus
            });
        }*/

      
        [HttpPost]
        public async Task<IActionResult> CreateOrder(Order order)
        {
            if (order == null || order.OrderItems == null || !order.OrderItems.Any())
            {
                return BadRequest("Order must contain at least one item.");
            }

            order.OrderDate = DateTime.UtcNow;
            order.OrderStatus = "Placed";

            // Check stock and calculate subtotals
            foreach (var item in order.OrderItems)
            {
                var product = await _context.Products
                    .FirstOrDefaultAsync(p => p.ProductId == item.ProductId);

                if (product == null)
                {
                    return BadRequest($"Product with ID {item.ProductId} not found.");
                }

                // Check available stock
                if (product.StockQuantity < item.Quantity)
                {
                    return BadRequest(
                        $"Not enough stock available for {product.ProductName}. " +
                        $"Available stock: {product.StockQuantity}."
                    );
                }

                // Use the current database price
                item.Price = product.Price;

                // Calculate subtotal
                item.SubTotal = item.Price * item.Quantity;

                // Reduce stock
                product.StockQuantity -= item.Quantity;
            }

            // Calculate total
            order.TotalAmount = order.OrderItems.Sum(item => item.SubTotal);

            // Save order and updated stock
            _context.Orders.Add(order);

            await _context.SaveChangesAsync();

            // Send order confirmation email
            try
            {
                await _emailService.SendOrderConfirmationAsync(order);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Email sending failed: {ex}");
            }

            return Ok(new
            {
                message = "Order placed successfully",
                orderId = order.OrderId
            });
        }


    }
}