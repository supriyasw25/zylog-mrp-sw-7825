using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Zylog_Domain.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddGateEntryDepartmentTransporterTables_7_8 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Department",
                columns: table => new
                {
                    DepartmentId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    DepartmentName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IsActive = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Department", x => x.DepartmentId);
                });

            migrationBuilder.CreateTable(
                name: "Transporter",
                columns: table => new
                {
                    TransporterId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    TransporterName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IsActive = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Transporter", x => x.TransporterId);
                });

            migrationBuilder.CreateTable(
                name: "GateEntryEmptyVehiclePickup",
                columns: table => new
                {
                    GateEntryEmptyVehiclePickupId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BrId = table.Column<int>(type: "int", nullable: false),
                    TransporterId = table.Column<int>(type: "int", nullable: false),
                    Series = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    GatePassNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DocDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    InTime = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    VehicleNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    GstNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DriverName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DriverContactNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    GrossWeightOfVehicle = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    GrWtOfEmptyVehicle = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    PhotoOfEmptyVehicle = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PhotoOfVehicleNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PhotoOfMaterial = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EmployeeName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DepartmentName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Observation = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ArInvoiceNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CustomerName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DestinationType = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DestinationName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OutTime = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    Remark = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    BranchBrId = table.Column<int>(type: "int", nullable: true),
                    CreatedBy = table.Column<int>(type: "int", nullable: false),
                    UpdatedBy = table.Column<int>(type: "int", nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_GateEntryEmptyVehiclePickup", x => x.GateEntryEmptyVehiclePickupId);
                    table.ForeignKey(
                        name: "FK_GateEntryEmptyVehiclePickup_Branch_BrId",
                        column: x => x.BrId,
                        principalTable: "Branch",
                        principalColumn: "BrId",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_GateEntryEmptyVehiclePickup_Branch_BranchBrId",
                        column: x => x.BranchBrId,
                        principalTable: "Branch",
                        principalColumn: "BrId");
                    table.ForeignKey(
                        name: "FK_GateEntryEmptyVehiclePickup_Transporter_TransporterId",
                        column: x => x.TransporterId,
                        principalTable: "Transporter",
                        principalColumn: "TransporterId",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "GateEntryMatInward",
                columns: table => new
                {
                    GateEntryMatInwardId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BrId = table.Column<int>(type: "int", nullable: false),
                    DepartmentId = table.Column<int>(type: "int", nullable: false),
                    TransporterId = table.Column<int>(type: "int", nullable: false),
                    GateEntryMatInwardNumber = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DocumentType = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DocumentNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SupplierCode = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SupplierName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    InvoiceNumber = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    InvoiceDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupplierInvoiceAmount = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    TypeOfInward = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    BaseDocumentNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    GrossWeightOfVehicle = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    DriverName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DriverContactNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    LrNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    LrDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DocDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    InTime = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OutDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    VehicleNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EmployeeName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Observation = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    GrossWtOfEmptyVehicle = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    PhotoOfMaterial = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PhotoOfVehicleNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    Remark = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    BranchBrId = table.Column<int>(type: "int", nullable: true),
                    CreatedBy = table.Column<int>(type: "int", nullable: false),
                    UpdatedBy = table.Column<int>(type: "int", nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_GateEntryMatInward", x => x.GateEntryMatInwardId);
                    table.ForeignKey(
                        name: "FK_GateEntryMatInward_Branch_BrId",
                        column: x => x.BrId,
                        principalTable: "Branch",
                        principalColumn: "BrId",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_GateEntryMatInward_Branch_BranchBrId",
                        column: x => x.BranchBrId,
                        principalTable: "Branch",
                        principalColumn: "BrId");
                    table.ForeignKey(
                        name: "FK_GateEntryMatInward_Department_DepartmentId",
                        column: x => x.DepartmentId,
                        principalTable: "Department",
                        principalColumn: "DepartmentId",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_GateEntryMatInward_Transporter_TransporterId",
                        column: x => x.TransporterId,
                        principalTable: "Transporter",
                        principalColumn: "TransporterId",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "GateEntryOutwardForGoods",
                columns: table => new
                {
                    GateEntryOutwardForGoodsId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BrId = table.Column<int>(type: "int", nullable: false),
                    DepartmentId = table.Column<int>(type: "int", nullable: false),
                    TransporterId = table.Column<int>(type: "int", nullable: false),
                    DocumentType = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DocumentNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Series = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DocDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ArInvoiceNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DestinationType = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Vehicle = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    VehicleNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    NameOfEmployee = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PhotoOfVehicleNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PhotoOfMaterial = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DocNum = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OutTime = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CustomerName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DestinationName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DriverContactNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    GrossWeightOfVehicle = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    DriverName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    Remark = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    BranchBrId = table.Column<int>(type: "int", nullable: true),
                    CreatedBy = table.Column<int>(type: "int", nullable: false),
                    UpdatedBy = table.Column<int>(type: "int", nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_GateEntryOutwardForGoods", x => x.GateEntryOutwardForGoodsId);
                    table.ForeignKey(
                        name: "FK_GateEntryOutwardForGoods_Branch_BrId",
                        column: x => x.BrId,
                        principalTable: "Branch",
                        principalColumn: "BrId",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_GateEntryOutwardForGoods_Branch_BranchBrId",
                        column: x => x.BranchBrId,
                        principalTable: "Branch",
                        principalColumn: "BrId");
                    table.ForeignKey(
                        name: "FK_GateEntryOutwardForGoods_Department_DepartmentId",
                        column: x => x.DepartmentId,
                        principalTable: "Department",
                        principalColumn: "DepartmentId",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_GateEntryOutwardForGoods_Transporter_TransporterId",
                        column: x => x.TransporterId,
                        principalTable: "Transporter",
                        principalColumn: "TransporterId",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "GateEntryMatInwardItem",
                columns: table => new
                {
                    GateEntryMatInwardItemId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    GateEntryMatInwardId = table.Column<int>(type: "int", nullable: false),
                    ItemId = table.Column<int>(type: "int", nullable: false),
                    Code = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    BaseQty = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    ActualQty = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    FreeText = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CreatedBy = table.Column<int>(type: "int", nullable: false),
                    UpdatedBy = table.Column<int>(type: "int", nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_GateEntryMatInwardItem", x => x.GateEntryMatInwardItemId);
                    table.ForeignKey(
                        name: "FK_GateEntryMatInwardItem_GateEntryMatInward_GateEntryMatInwardId",
                        column: x => x.GateEntryMatInwardId,
                        principalTable: "GateEntryMatInward",
                        principalColumn: "GateEntryMatInwardId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_GateEntryMatInwardItem_Item_ItemId",
                        column: x => x.ItemId,
                        principalTable: "Item",
                        principalColumn: "ItemId",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "GateEntryOutwardForGoodsItem",
                columns: table => new
                {
                    GateEntryOutwardForGoodsItemId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    GateEntryOutwardForGoodsId = table.Column<int>(type: "int", nullable: false),
                    Code = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    BaseQty = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    ActualQty = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    FreeText = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CreatedBy = table.Column<int>(type: "int", nullable: false),
                    UpdatedBy = table.Column<int>(type: "int", nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_GateEntryOutwardForGoodsItem", x => x.GateEntryOutwardForGoodsItemId);
                    table.ForeignKey(
                        name: "FK_GateEntryOutwardForGoodsItem_GateEntryOutwardForGoods_GateEntryOutwardForGoodsId",
                        column: x => x.GateEntryOutwardForGoodsId,
                        principalTable: "GateEntryOutwardForGoods",
                        principalColumn: "GateEntryOutwardForGoodsId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_GateEntryEmptyVehiclePickup_BranchBrId",
                table: "GateEntryEmptyVehiclePickup",
                column: "BranchBrId");

            migrationBuilder.CreateIndex(
                name: "IX_GateEntryEmptyVehiclePickup_BrId",
                table: "GateEntryEmptyVehiclePickup",
                column: "BrId");

            migrationBuilder.CreateIndex(
                name: "IX_GateEntryEmptyVehiclePickup_TransporterId",
                table: "GateEntryEmptyVehiclePickup",
                column: "TransporterId");

            migrationBuilder.CreateIndex(
                name: "IX_GateEntryMatInward_BranchBrId",
                table: "GateEntryMatInward",
                column: "BranchBrId");

            migrationBuilder.CreateIndex(
                name: "IX_GateEntryMatInward_BrId",
                table: "GateEntryMatInward",
                column: "BrId");

            migrationBuilder.CreateIndex(
                name: "IX_GateEntryMatInward_DepartmentId",
                table: "GateEntryMatInward",
                column: "DepartmentId");

            migrationBuilder.CreateIndex(
                name: "IX_GateEntryMatInward_TransporterId",
                table: "GateEntryMatInward",
                column: "TransporterId");

            migrationBuilder.CreateIndex(
                name: "IX_GateEntryMatInwardItem_GateEntryMatInwardId",
                table: "GateEntryMatInwardItem",
                column: "GateEntryMatInwardId");

            migrationBuilder.CreateIndex(
                name: "IX_GateEntryMatInwardItem_ItemId",
                table: "GateEntryMatInwardItem",
                column: "ItemId");

            migrationBuilder.CreateIndex(
                name: "IX_GateEntryOutwardForGoods_BranchBrId",
                table: "GateEntryOutwardForGoods",
                column: "BranchBrId");

            migrationBuilder.CreateIndex(
                name: "IX_GateEntryOutwardForGoods_BrId",
                table: "GateEntryOutwardForGoods",
                column: "BrId");

            migrationBuilder.CreateIndex(
                name: "IX_GateEntryOutwardForGoods_DepartmentId",
                table: "GateEntryOutwardForGoods",
                column: "DepartmentId");

            migrationBuilder.CreateIndex(
                name: "IX_GateEntryOutwardForGoods_TransporterId",
                table: "GateEntryOutwardForGoods",
                column: "TransporterId");

            migrationBuilder.CreateIndex(
                name: "IX_GateEntryOutwardForGoodsItem_GateEntryOutwardForGoodsId",
                table: "GateEntryOutwardForGoodsItem",
                column: "GateEntryOutwardForGoodsId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "GateEntryEmptyVehiclePickup");

            migrationBuilder.DropTable(
                name: "GateEntryMatInwardItem");

            migrationBuilder.DropTable(
                name: "GateEntryOutwardForGoodsItem");

            migrationBuilder.DropTable(
                name: "GateEntryMatInward");

            migrationBuilder.DropTable(
                name: "GateEntryOutwardForGoods");

            migrationBuilder.DropTable(
                name: "Department");

            migrationBuilder.DropTable(
                name: "Transporter");
        }
    }
}
