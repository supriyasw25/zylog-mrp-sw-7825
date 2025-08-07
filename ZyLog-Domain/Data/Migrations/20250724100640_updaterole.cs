using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Zylog_Domain.Migrations
{
    /// <inheritdoc />
    public partial class updaterole : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "BranchId",
                table: "RoleMenuMapping",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "ComapanyId",
                table: "RoleMenuMapping",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "WarehouseId",
                table: "RoleMenuMapping",
                type: "int",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "BranchId",
                table: "RoleMenuMapping");

            migrationBuilder.DropColumn(
                name: "ComapanyId",
                table: "RoleMenuMapping");

            migrationBuilder.DropColumn(
                name: "WarehouseId",
                table: "RoleMenuMapping");
        }
    }
}
