using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Zylog_Domain.Migrations
{
    /// <inheritdoc />
    public partial class batch11 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<int>(
                name: "EnumValue",
                table: "Enum",
                type: "int",
                nullable: true,
                oldClrType: typeof(int),
                oldType: "int");

            migrationBuilder.AlterColumn<string>(
                name: "EnumType",
                table: "Enum",
                type: "nvarchar(max)",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.AlterColumn<string>(
                name: "EnumName",
                table: "Enum",
                type: "nvarchar(max)",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.CreateTable(
                name: "ItemBatchHeader",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BatchNumber = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CreatedBy = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    TotalRecords = table.Column<int>(type: "int", nullable: true),
                    ValidRecords = table.Column<int>(type: "int", nullable: true),
                    ErrorRecords = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ItemBatchHeader", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "ItemBatchMapping",
                columns: table => new
                {
                    ItemBatchId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BatchNumber = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    UploadedBy = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    UploadedOn = table.Column<DateTime>(type: "datetime2", nullable: false),
                    IsValid = table.Column<bool>(type: "bit", nullable: false),
                    ErrorMessage = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IsProcessed = table.Column<bool>(type: "bit", nullable: false),
                    CompanyId = table.Column<int>(type: "int", nullable: true),
                    ItemNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ItemDescription = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ForeignName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ItemGroup = table.Column<int>(type: "int", nullable: true),
                    ItemGrpName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TaxLiable = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PurchasingItem = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SalesItem = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    InventoryItem = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DefaultWarehouse = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PurchasingUoM = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ItemsperPurchasingUnit = table.Column<int>(type: "int", nullable: true),
                    MinimumInventoryLevel = table.Column<int>(type: "int", nullable: true),
                    MaximumInventoryLevel = table.Column<int>(type: "int", nullable: true),
                    SalesUoM = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    NoofItemsperSalesUnit = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ValuationMethod = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ManageBatchNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Active = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ActiveFrom = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ActiveTo = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Inactive = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    InactiveFrom = table.Column<DateTime>(type: "datetime2", nullable: true),
                    InactiveTo = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ItemType = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    IssueMethod = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    InventoryUoM = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PlanningMethod = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ProcurementMethod = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OrderInterval = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OrderMultiple = table.Column<int>(type: "int", nullable: true),
                    MinimumOrderQuantity = table.Column<int>(type: "int", nullable: true),
                    LeadTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ChapterID = table.Column<int>(type: "int", nullable: true),
                    HSNCode = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SUBGROUP = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SubgrpName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    UoMFactorinKgs = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    UoMFactorinSqMeter = table.Column<int>(type: "int", nullable: true),
                    LENGTH = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    WIDTH = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    THICKNESS = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    InCmgQC = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    InProcessQC = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OutgngQC = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    GenericName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SampleSize = table.Column<int>(type: "int", nullable: true),
                    SCRAPITEM = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    QAStatus = table.Column<int>(type: "int", nullable: true),
                    DENSITY = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    TEXTURE = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    IsActive = table.Column<bool>(type: "bit", nullable: true),
                    CreatedBy = table.Column<int>(type: "int", nullable: false),
                    UpdatedBy = table.Column<int>(type: "int", nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ItemBatchMapping", x => x.ItemBatchId);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ItemBatchHeader");

            migrationBuilder.DropTable(
                name: "ItemBatchMapping");

            migrationBuilder.AlterColumn<int>(
                name: "EnumValue",
                table: "Enum",
                type: "int",
                nullable: false,
                defaultValue: 0,
                oldClrType: typeof(int),
                oldType: "int",
                oldNullable: true);

            migrationBuilder.AlterColumn<string>(
                name: "EnumType",
                table: "Enum",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "",
                oldClrType: typeof(string),
                oldType: "nvarchar(max)",
                oldNullable: true);

            migrationBuilder.AlterColumn<string>(
                name: "EnumName",
                table: "Enum",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "",
                oldClrType: typeof(string),
                oldType: "nvarchar(max)",
                oldNullable: true);
        }
    }
}
