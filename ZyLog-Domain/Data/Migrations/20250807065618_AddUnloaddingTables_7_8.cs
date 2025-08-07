using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Zylog_Domain.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddUnloaddingTables_7_8 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "ItemId",
                table: "GateEntryOutwardForGoodsItem",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateTable(
                name: "UnloadingSlip",
                columns: table => new
                {
                    UnloadingSlipId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    GateEntryMatInwardId = table.Column<int>(type: "int", nullable: false),
                    GateEntryMatInwardItemId = table.Column<int>(type: "int", nullable: false),
                    BranchId = table.Column<int>(type: "int", nullable: false),
                    GRRNumber = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    GRRDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    BatchNo = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    InvoiceNo = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    QrCodeSerialNo = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Quantity = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    UnloadQty = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    CreatedBy = table.Column<int>(type: "int", nullable: false),
                    UpdatedBy = table.Column<int>(type: "int", nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_UnloadingSlip", x => x.UnloadingSlipId);
                    table.ForeignKey(
                        name: "FK_UnloadingSlip_Branch_BranchId",
                        column: x => x.BranchId,
                        principalTable: "Branch",
                        principalColumn: "BrId",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_UnloadingSlip_GateEntryMatInwardItem_GateEntryMatInwardItemId",
                        column: x => x.GateEntryMatInwardItemId,
                        principalTable: "GateEntryMatInwardItem",
                        principalColumn: "GateEntryMatInwardItemId",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_UnloadingSlip_GateEntryMatInward_GateEntryMatInwardId",
                        column: x => x.GateEntryMatInwardId,
                        principalTable: "GateEntryMatInward",
                        principalColumn: "GateEntryMatInwardId",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "IX_GateEntryOutwardForGoodsItem_ItemId",
                table: "GateEntryOutwardForGoodsItem",
                column: "ItemId");

            migrationBuilder.CreateIndex(
                name: "IX_UnloadingSlip_BranchId",
                table: "UnloadingSlip",
                column: "BranchId");

            migrationBuilder.CreateIndex(
                name: "IX_UnloadingSlip_GateEntryMatInwardId",
                table: "UnloadingSlip",
                column: "GateEntryMatInwardId");

            migrationBuilder.CreateIndex(
                name: "IX_UnloadingSlip_GateEntryMatInwardItemId",
                table: "UnloadingSlip",
                column: "GateEntryMatInwardItemId");

            migrationBuilder.AddForeignKey(
                name: "FK_GateEntryOutwardForGoodsItem_Item_ItemId",
                table: "GateEntryOutwardForGoodsItem",
                column: "ItemId",
                principalTable: "Item",
                principalColumn: "ItemId",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_GateEntryOutwardForGoodsItem_Item_ItemId",
                table: "GateEntryOutwardForGoodsItem");

            migrationBuilder.DropTable(
                name: "UnloadingSlip");

            migrationBuilder.DropIndex(
                name: "IX_GateEntryOutwardForGoodsItem_ItemId",
                table: "GateEntryOutwardForGoodsItem");

            migrationBuilder.DropColumn(
                name: "ItemId",
                table: "GateEntryOutwardForGoodsItem");
        }
    }
}
