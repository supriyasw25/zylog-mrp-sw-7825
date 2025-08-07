using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Zylog_Domain.Migrations
{
    /// <inheritdoc />
    public partial class warehousemapping1 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "UserBranchMappings",
                columns: table => new
                {
                    UserBranchMappingId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserId = table.Column<int>(type: "int", nullable: true),
                    BranchId = table.Column<int>(type: "int", nullable: true),
                    IsActive = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_UserBranchMappings", x => x.UserBranchMappingId);
                    table.ForeignKey(
                        name: "FK_UserBranchMappings_AspNetUsers_UserId",
                        column: x => x.UserId,
                        principalTable: "AspNetUsers",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_UserBranchMappings_Branch_BranchId",
                        column: x => x.BranchId,
                        principalTable: "Branch",
                        principalColumn: "BrId");
                });

            migrationBuilder.CreateTable(
                name: "UserWarehouseMappings",
                columns: table => new
                {
                    UserWarehouseMappingId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserId = table.Column<int>(type: "int", nullable: true),
                    WarehouseId = table.Column<int>(type: "int", nullable: true),
                    IsActive = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_UserWarehouseMappings", x => x.UserWarehouseMappingId);
                    table.ForeignKey(
                        name: "FK_UserWarehouseMappings_AspNetUsers_UserId",
                        column: x => x.UserId,
                        principalTable: "AspNetUsers",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_UserWarehouseMappings_Warehouse_WarehouseId",
                        column: x => x.WarehouseId,
                        principalTable: "Warehouse",
                        principalColumn: "WarehouseId",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "IX_UserBranchMappings_BranchId",
                table: "UserBranchMappings",
                column: "BranchId");

            migrationBuilder.CreateIndex(
                name: "IX_UserBranchMappings_UserId",
                table: "UserBranchMappings",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_UserWarehouseMappings_UserId",
                table: "UserWarehouseMappings",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_UserWarehouseMappings_WarehouseId",
                table: "UserWarehouseMappings",
                column: "WarehouseId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "UserBranchMappings");

            migrationBuilder.DropTable(
                name: "UserWarehouseMappings");
        }
    }
}
