using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BarberAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddRezervimet : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Rezervimet_Berberet_BerberiId",
                table: "Rezervimet");

            migrationBuilder.DropForeignKey(
                name: "FK_Rezervimet_Klientet_KlientiId",
                table: "Rezervimet");

            migrationBuilder.RenameColumn(
                name: "KlientiId",
                table: "Rezervimet",
                newName: "KlientId");

            migrationBuilder.RenameColumn(
                name: "Data",
                table: "Rezervimet",
                newName: "DataRezervimit");

            migrationBuilder.RenameColumn(
                name: "BerberiId",
                table: "Rezervimet",
                newName: "BerberId");

            migrationBuilder.RenameIndex(
                name: "IX_Rezervimet_KlientiId",
                table: "Rezervimet",
                newName: "IX_Rezervimet_KlientId");

            migrationBuilder.RenameIndex(
                name: "IX_Rezervimet_BerberiId",
                table: "Rezervimet",
                newName: "IX_Rezervimet_BerberId");

            migrationBuilder.AddForeignKey(
                name: "FK_Rezervimet_Berberet_BerberId",
                table: "Rezervimet",
                column: "BerberId",
                principalTable: "Berberet",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Rezervimet_Klientet_KlientId",
                table: "Rezervimet",
                column: "KlientId",
                principalTable: "Klientet",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Rezervimet_Berberet_BerberId",
                table: "Rezervimet");

            migrationBuilder.DropForeignKey(
                name: "FK_Rezervimet_Klientet_KlientId",
                table: "Rezervimet");

            migrationBuilder.RenameColumn(
                name: "KlientId",
                table: "Rezervimet",
                newName: "KlientiId");

            migrationBuilder.RenameColumn(
                name: "DataRezervimit",
                table: "Rezervimet",
                newName: "Data");

            migrationBuilder.RenameColumn(
                name: "BerberId",
                table: "Rezervimet",
                newName: "BerberiId");

            migrationBuilder.RenameIndex(
                name: "IX_Rezervimet_KlientId",
                table: "Rezervimet",
                newName: "IX_Rezervimet_KlientiId");

            migrationBuilder.RenameIndex(
                name: "IX_Rezervimet_BerberId",
                table: "Rezervimet",
                newName: "IX_Rezervimet_BerberiId");

            migrationBuilder.AddForeignKey(
                name: "FK_Rezervimet_Berberet_BerberiId",
                table: "Rezervimet",
                column: "BerberiId",
                principalTable: "Berberet",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Rezervimet_Klientet_KlientiId",
                table: "Rezervimet",
                column: "KlientiId",
                principalTable: "Klientet",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
