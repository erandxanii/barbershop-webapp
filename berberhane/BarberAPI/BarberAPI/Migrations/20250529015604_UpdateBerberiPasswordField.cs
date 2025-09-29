using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BarberAPI.Migrations
{
    /// <inheritdoc />
    public partial class UpdateBerberiPasswordField : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "NumriTelefonit",
                table: "Berberet",
                newName: "Password");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Password",
                table: "Berberet",
                newName: "NumriTelefonit");
        }
    }
}
