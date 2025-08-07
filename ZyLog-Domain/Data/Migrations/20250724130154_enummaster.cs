using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Zylog_Domain.Migrations
{
    /// <inheritdoc />
    public partial class enummaster : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Enum",
                columns: table => new
                {
                    EnumId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    EnumType = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    EnumValue = table.Column<int>(type: "int", nullable: false),
                    EnumName = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Enum", x => x.EnumId);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Enum");
        }
    }
}
