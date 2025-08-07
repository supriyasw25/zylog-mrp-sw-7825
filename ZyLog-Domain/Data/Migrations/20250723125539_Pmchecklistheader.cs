using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Zylog_Domain.Migrations
{
    /// <inheritdoc />
    public partial class Pmchecklistheader : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_ItemLocation_Branch_BranchID",
                table: "ItemLocation");

            migrationBuilder.DropForeignKey(
                name: "FK_ItemLocation_Company_CompanyID",
                table: "ItemLocation");

            migrationBuilder.DropForeignKey(
                name: "FK_QualityChecklistLines_QualityChecklistHeader_ChecklistHeaderID",
                table: "QualityChecklistLines");

            migrationBuilder.RenameColumn(
                name: "ChecklistHeaderID",
                table: "QualityChecklistLines",
                newName: "ChecklistHeaderId");

            migrationBuilder.RenameColumn(
                name: "ChecklistLineID",
                table: "QualityChecklistLines",
                newName: "ChecklistLineId");

            migrationBuilder.RenameIndex(
                name: "IX_QualityChecklistLines_ChecklistHeaderID",
                table: "QualityChecklistLines",
                newName: "IX_QualityChecklistLines_ChecklistHeaderId");

            migrationBuilder.RenameColumn(
                name: "ChecklistHeaderID",
                table: "QualityChecklistHeader",
                newName: "ChecklistHeaderId");

            migrationBuilder.RenameColumn(
                name: "CompanyID",
                table: "ItemLocation",
                newName: "CompanyId");

            migrationBuilder.RenameColumn(
                name: "BranchID",
                table: "ItemLocation",
                newName: "BranchId");

            migrationBuilder.RenameColumn(
                name: "ItemLocationID",
                table: "ItemLocation",
                newName: "ItemLocationId");

            migrationBuilder.RenameIndex(
                name: "IX_ItemLocation_CompanyID",
                table: "ItemLocation",
                newName: "IX_ItemLocation_CompanyId");

            migrationBuilder.RenameIndex(
                name: "IX_ItemLocation_BranchID",
                table: "ItemLocation",
                newName: "IX_ItemLocation_BranchId");

            migrationBuilder.AlterColumn<string>(
                name: "Description",
                table: "ItemLocation",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "",
                oldClrType: typeof(string),
                oldType: "nvarchar(max)",
                oldNullable: true);

            migrationBuilder.CreateTable(
                name: "PMChecklistHeader",
                columns: table => new
                {
                    PMChecklistId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ChecklistNumber = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    CreatedBy = table.Column<int>(type: "int", nullable: false),
                    UpdatedBy = table.Column<int>(type: "int", nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PMChecklistHeader", x => x.PMChecklistId);
                });

            migrationBuilder.CreateTable(
                name: "PMChecklistLines",
                columns: table => new
                {
                    PMChecklistlineId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    PMChecklistId = table.Column<int>(type: "int", nullable: false),
                    Section = table.Column<int>(type: "int", nullable: false),
                    Header = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Specifications = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    RevisionNo = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    WRF = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreatedBy = table.Column<int>(type: "int", nullable: false),
                    UpdatedBy = table.Column<int>(type: "int", nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PMChecklistLines", x => x.PMChecklistlineId);
                    table.ForeignKey(
                        name: "FK_PMChecklistLines_PMChecklistHeader_PMChecklistId",
                        column: x => x.PMChecklistId,
                        principalTable: "PMChecklistHeader",
                        principalColumn: "PMChecklistId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "PMCheckSheetEntries",
                columns: table => new
                {
                    PMEntryId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    MachineId = table.Column<int>(type: "int", nullable: false),
                    PMChecklistId = table.Column<int>(type: "int", nullable: false),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Status = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Remark = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    CreatedBy = table.Column<int>(type: "int", nullable: false),
                    UpdatedBy = table.Column<int>(type: "int", nullable: true),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PMCheckSheetEntries", x => x.PMEntryId);
                    table.ForeignKey(
                        name: "FK_PMCheckSheetEntries_Machine_MachineId",
                        column: x => x.MachineId,
                        principalTable: "Machine",
                        principalColumn: "MachineId",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_PMCheckSheetEntries_PMChecklistHeader_PMChecklistId",
                        column: x => x.PMChecklistId,
                        principalTable: "PMChecklistHeader",
                        principalColumn: "PMChecklistId",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "IX_PMChecklistLines_PMChecklistId",
                table: "PMChecklistLines",
                column: "PMChecklistId");

            migrationBuilder.CreateIndex(
                name: "IX_PMCheckSheetEntries_MachineId",
                table: "PMCheckSheetEntries",
                column: "MachineId");

            migrationBuilder.CreateIndex(
                name: "IX_PMCheckSheetEntries_PMChecklistId",
                table: "PMCheckSheetEntries",
                column: "PMChecklistId");

            migrationBuilder.AddForeignKey(
                name: "FK_ItemLocation_Branch_BranchId",
                table: "ItemLocation",
                column: "BranchId",
                principalTable: "Branch",
                principalColumn: "BrId",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_ItemLocation_Company_CompanyId",
                table: "ItemLocation",
                column: "CompanyId",
                principalTable: "Company",
                principalColumn: "CompanyId",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_QualityChecklistLines_QualityChecklistHeader_ChecklistHeaderId",
                table: "QualityChecklistLines",
                column: "ChecklistHeaderId",
                principalTable: "QualityChecklistHeader",
                principalColumn: "ChecklistHeaderId",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_ItemLocation_Branch_BranchId",
                table: "ItemLocation");

            migrationBuilder.DropForeignKey(
                name: "FK_ItemLocation_Company_CompanyId",
                table: "ItemLocation");

            migrationBuilder.DropForeignKey(
                name: "FK_QualityChecklistLines_QualityChecklistHeader_ChecklistHeaderId",
                table: "QualityChecklistLines");

            migrationBuilder.DropTable(
                name: "PMChecklistLines");

            migrationBuilder.DropTable(
                name: "PMCheckSheetEntries");

            migrationBuilder.DropTable(
                name: "PMChecklistHeader");

            migrationBuilder.RenameColumn(
                name: "ChecklistHeaderId",
                table: "QualityChecklistLines",
                newName: "ChecklistHeaderID");

            migrationBuilder.RenameColumn(
                name: "ChecklistLineId",
                table: "QualityChecklistLines",
                newName: "ChecklistLineID");

            migrationBuilder.RenameIndex(
                name: "IX_QualityChecklistLines_ChecklistHeaderId",
                table: "QualityChecklistLines",
                newName: "IX_QualityChecklistLines_ChecklistHeaderID");

            migrationBuilder.RenameColumn(
                name: "ChecklistHeaderId",
                table: "QualityChecklistHeader",
                newName: "ChecklistHeaderID");

            migrationBuilder.RenameColumn(
                name: "CompanyId",
                table: "ItemLocation",
                newName: "CompanyID");

            migrationBuilder.RenameColumn(
                name: "BranchId",
                table: "ItemLocation",
                newName: "BranchID");

            migrationBuilder.RenameColumn(
                name: "ItemLocationId",
                table: "ItemLocation",
                newName: "ItemLocationID");

            migrationBuilder.RenameIndex(
                name: "IX_ItemLocation_CompanyId",
                table: "ItemLocation",
                newName: "IX_ItemLocation_CompanyID");

            migrationBuilder.RenameIndex(
                name: "IX_ItemLocation_BranchId",
                table: "ItemLocation",
                newName: "IX_ItemLocation_BranchID");

            migrationBuilder.AlterColumn<string>(
                name: "Description",
                table: "ItemLocation",
                type: "nvarchar(max)",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.AddForeignKey(
                name: "FK_ItemLocation_Branch_BranchID",
                table: "ItemLocation",
                column: "BranchID",
                principalTable: "Branch",
                principalColumn: "BrId",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_ItemLocation_Company_CompanyID",
                table: "ItemLocation",
                column: "CompanyID",
                principalTable: "Company",
                principalColumn: "CompanyId",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_QualityChecklistLines_QualityChecklistHeader_ChecklistHeaderID",
                table: "QualityChecklistLines",
                column: "ChecklistHeaderID",
                principalTable: "QualityChecklistHeader",
                principalColumn: "ChecklistHeaderID",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
