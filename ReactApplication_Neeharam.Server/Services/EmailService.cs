
using MailKit.Net.Smtp;
using MailKit.Security;
using MimeKit;
using ReactApplication_Neeharam.Server.Models;

namespace ReactApplication_Neeharam.Server.Services
{
    public class EmailService
    {
        private readonly IConfiguration _configuration;

        public EmailService(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public async Task SendOrderConfirmationAsync(Order order)
        {
            var emailSettings = _configuration.GetSection("EmailSettings");

            var senderEmail = emailSettings["SenderEmail"];
            var senderName = emailSettings["SenderName"];
            var appPassword = emailSettings["AppPassword"];

            var message = new MimeMessage();

            message.From.Add(new MailboxAddress(senderName, senderEmail));
            message.To.Add(new MailboxAddress(
                order.CustomerName,
                order.CustomerEmail));

            message.Subject = $"NEEHARAM - Order Confirmation #{order.OrderId}";

            var body = $@"
Dear {order.CustomerName},

Thank you for shopping with NEEHARAM!

Your order has been placed successfully.

Order ID: #{order.OrderId}
Order Date: {order.OrderDate:dd-MM-yyyy HH:mm}

ORDER DETAILS
----------------------------
";

            foreach (var item in order.OrderItems)
            {
                body += $@"
{item.ProductName}
Quantity: {item.Quantity}
Price: ₹{item.Price:N2}
Subtotal: ₹{item.SubTotal:N2}
";
            }

            body += $@"

----------------------------
Total Amount: ₹{order.TotalAmount:N2}
Payment Method: {order.PaymentMethod}
Order Status: {order.OrderStatus}

Delivery Address:
{order.Address}
{order.City} - {order.Pincode}

We will keep you updated about your order.

Thank you for choosing NEEHARAM!
";

            message.Body = new TextPart("plain")
            {
                Text = body
            };

            using var smtp = new SmtpClient();

            await smtp.ConnectAsync(
                "smtp.gmail.com",
                587,
                SecureSocketOptions.StartTls);

            await smtp.AuthenticateAsync(
                senderEmail,
                appPassword);

            await smtp.SendAsync(message);

            await smtp.DisconnectAsync(true);
        }
    }
}