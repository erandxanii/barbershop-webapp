using Microsoft.EntityFrameworkCore;
using BarberAPI.Models;

namespace BarberAPI.Data
{
    public class BarberDbContext : DbContext
    {
        public BarberDbContext(DbContextOptions<BarberDbContext> options) : base(options) {
            var basePath = Path.GetFullPath(Path.Combine(Directory.GetCurrentDirectory(), "..", "..", ".."));
            Console.WriteLine("Looking for appsettings.json in: " + basePath);  // Ky është kodi që donim!
        }

        public DbSet<Klienti> Klientet { get; set; }
        public DbSet<Berberi> Berberet { get; set; }
        public DbSet<Rezervimi> Rezervimet { get; set; }

    }
}
