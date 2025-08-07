using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Zylog_Domain.Migrations
{
    /// <inheritdoc />
    public partial class ItemMaster : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Item",
                columns: table => new
                {
                    ItemId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    CompanyId = table.Column<int>(type: "int", nullable: false),
                    ItemNo = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ItemDescription = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ForeignName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ItemGroup = table.Column<int>(type: "int", nullable: false),
                    ItemGrpName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    TaxLiable = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PurchasingItem = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SalesItem = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    InventoryItem = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    DefaultWarehouse = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PurchasingUoM = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ItemsperPurchasingUnit = table.Column<int>(type: "int", nullable: false),
                    MinimumInventoryLevel = table.Column<int>(type: "int", nullable: false),
                    MaximumInventoryLevel = table.Column<int>(type: "int", nullable: false),
                    SalesUoM = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    NoofItemsperSalesUnit = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ValuationMethod = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ManageBatchNo = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Active = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ActiveFrom = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ActiveTo = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Inactive = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    InactiveFrom = table.Column<DateTime>(type: "datetime2", nullable: false),
                    InactiveTo = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ItemType = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IssueMethod = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    InventoryUoM = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PlanningMethod = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ProcurementMethod = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    OrderInterval = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    OrderMultiple = table.Column<int>(type: "int", nullable: false),
                    MinimumOrderQuantity = table.Column<int>(type: "int", nullable: false),
                    LeadTime = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ChapterID = table.Column<int>(type: "int", nullable: false),
                    HSNCode = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SUBGROUP = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SubgrpName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    UoMFactorinKgs = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    UoMFactorinSqMeter = table.Column<int>(type: "int", nullable: false),
                    LENGTH = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    WIDTH = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    THICKNESS = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    InCmgQC = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    InProcessQC = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    OutgngQC = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    GenericName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SampleSize = table.Column<int>(type: "int", nullable: false),
                    SCRAPITEM = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    QAStatus = table.Column<int>(type: "int", nullable: false),
                    DENSITY = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    TEXTURE = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    CreatedBy = table.Column<int>(type: "int", nullable: false),
                    UpdatedBy = table.Column<int>(type: "int", nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Item", x => x.ItemId);
                    table.ForeignKey(
                        name: "FK_Item_Company_CompanyId",
                        column: x => x.CompanyId,
                        principalTable: "Company",
                        principalColumn: "CompanyId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "BOM",
                columns: table => new
                {
                    BomId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ItemId = table.Column<int>(type: "int", nullable: false),
                    ParentItemId = table.Column<int>(type: "int", nullable: false),
                    Quantity = table.Column<int>(type: "int", nullable: false),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    CreatedBy = table.Column<int>(type: "int", nullable: false),
                    UpdatedBy = table.Column<int>(type: "int", nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BOM", x => x.BomId);
                    table.ForeignKey(
                        name: "FK_BOM_Item_ItemId",
                        column: x => x.ItemId,
                        principalTable: "Item",
                        principalColumn: "ItemId",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_BOM_Item_ParentItemId",
                        column: x => x.ParentItemId,
                        principalTable: "Item",
                        principalColumn: "ItemId",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "IX_BOM_ItemId",
                table: "BOM",
                column: "ItemId");

            migrationBuilder.CreateIndex(
                name: "IX_BOM_ParentItemId",
                table: "BOM",
                column: "ParentItemId");

            migrationBuilder.CreateIndex(
                name: "IX_Item_CompanyId",
                table: "Item",
                column: "CompanyId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "BOM");

            migrationBuilder.DropTable(
                name: "Item");
        }
    }
}
