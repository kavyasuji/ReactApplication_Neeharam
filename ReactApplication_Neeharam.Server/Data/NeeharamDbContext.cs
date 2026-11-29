/*using Microsoft.EntityFrameworkCore;
using ReactApplication_Neeharam.Server.Models;

namespace ReactApplication_Neeharam.Server.Data
{
    public class NeeharamDbContext : DbContext
    {
        public NeeharamDbContext(DbContextOptions<NeeharamDbContext> options)
            : base(options)
        {
        }

        public DbSet<Product> Products { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Product>()
                .Property(p => p.Price)
                .HasPrecision(10, 2);
        }
    }
}*/
using Microsoft.EntityFrameworkCore;
using ReactApplication_Neeharam.Server.Models;

namespace ReactApplication_Neeharam.Server.Data
{
    public class NeeharamDbContext : DbContext
    {
        public NeeharamDbContext(
            DbContextOptions<NeeharamDbContext> options)
            : base(options)
        {
        }

        public DbSet<Product> Products { get; set; }

        public DbSet<Order> Orders { get; set; }

        public DbSet<OrderItem> OrderItems { get; set; }

        protected override void OnModelCreating(
            ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Product>()
                .Property(p => p.Price)
                .HasPrecision(10, 2);

            modelBuilder.Entity<Order>()
                .Property(o => o.TotalAmount)
                .HasPrecision(10, 2);

            modelBuilder.Entity<OrderItem>()
                .Property(o => o.Price)
                .HasPrecision(10, 2);

            modelBuilder.Entity<OrderItem>()
                .Property(o => o.SubTotal)
                .HasPrecision(10, 2);

            modelBuilder.Entity<Order>()
                .HasMany(o => o.OrderItems)
                .WithOne(i => i.Order)
                .HasForeignKey(i => i.OrderId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}