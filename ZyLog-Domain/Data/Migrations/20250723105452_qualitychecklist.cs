using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Zylog_Domain.Migrations
{
    /// <inheritdoc />
    public partial class qualitychecklist : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "QualityChecklistHeader",
                columns: table => new
                {
                    ChecklistHeaderID = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ChecklistNumber = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    NumberOfPoints = table.Column<int>(type: "int", nullable: false),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    CreatedBy = table.Column<int>(type: "int", nullable: false),
                    UpdatedBy = table.Column<int>(type: "int", nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_QualityChecklistHeader", x => x.ChecklistHeaderID);
                });

            migrationBuilder.CreateTable(
                name: "QualityChecklistLines",
                columns: table => new
                {
                    ChecklistLineID = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ChecklistHeaderID = table.Column<int>(type: "int", nullable: false),
                    Section = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Specifications = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    CreatedBy = table.Column<int>(type: "int", nullable: false),
                    UpdatedBy = table.Column<int>(type: "int", nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_QualityChecklistLines", x => x.ChecklistLineID);
                    table.ForeignKey(
                        name: "FK_QualityChecklistLines_QualityChecklistHeader_ChecklistHeaderID",
                        column: x => x.ChecklistHeaderID,
                        principalTable: "QualityChecklistHeader",
                        principalColumn: "ChecklistHeaderID",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_QualityChecklistLines_ChecklistHeaderID",
                table: "QualityChecklistLines",
                column: "ChecklistHeaderID");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "QualityChecklistLines");

            migrationBuilder.DropTable(
                name: "QualityChecklistHeader");
        }
    }
}
