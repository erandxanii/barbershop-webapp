using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;
using System.IO;

namespace BarberAPI.Data
{
    public class BarberDbContextFactory : IDesignTimeDbContextFactory<BarberDbContext>
    {
        public BarberDbContext CreateDbContext(string[] args)
        {
            // Rruga e saktë drejt appsettings.json
            var basePath = @"C:\Users\Admin\OneDrive\Desktop\berberhane\BarberAPI\BarberAPI";

            IConfigurationRoot configuration = new ConfigurationBuilder()
                .SetBasePath(basePath)
                .AddJsonFile("appsettings.json", optional: false, reloadOnChange: true)
                .Build();

            var builder = new DbContextOptionsBuilder<BarberDbContext>();
            var connectionString = configuration.GetConnectionString("DefaultConnection");

            builder.UseSqlServer(connectionString);

            return new BarberDbContext(builder.Options);
        }
    }
}
