using Microsoft.EntityFrameworkCore;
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
}