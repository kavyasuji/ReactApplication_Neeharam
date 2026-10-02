
namespace ReactApplication_Neeharam.Server.Models
{
    public class Order
    {
        public int OrderId { get; set; }

        public string CustomerName { get; set; } = string.Empty;

        public string CustomerEmail { get; set; } = string.Empty;

        public string CustomerPhone { get; set; } = string.Empty;

        public string Address { get; set; } = string.Empty;

        public string City { get; set; } = string.Empty;

        public string Pincode { get; set; } = string.Empty;

        public string PaymentMethod { get; set; } = "COD";

        public decimal TotalAmount { get; set; }

        public DateTime OrderDate { get; set; } = DateTime.UtcNow;

        public string OrderStatus { get; set; } = "Placed";

        public List<OrderItem> OrderItems { get; set; } = new();
    }
}