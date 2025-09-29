using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BarberAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddBerberet : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "NumriTelefonit",
                table: "Berberet",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "NumriTelefonit",
                table: "Berberet");
        }
    }
}
