

using System.Text.Json.Serialization;

namespace ReactApplication_Neeharam.Server.Models
{
    public class OrderItem
    {
        public int OrderItemId { get; set; }

        public int OrderId { get; set; }

        public int ProductId { get; set; }

        public string ProductName { get; set; } = string.Empty;

        public decimal Price { get; set; }

        public int Quantity { get; set; }

        public decimal SubTotal { get; set; }
        [JsonIgnore]
        public Order? Order { get; set; }
    }
}
