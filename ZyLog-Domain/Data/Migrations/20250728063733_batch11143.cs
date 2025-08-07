using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Zylog_Domain.Migrations
{
    /// <inheritdoc />
    public partial class batch11143 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
           
            migrationBuilder.DropForeignKey(
         name: "FK_RoleMenuMapping_Menu_MenuId",
         table: "RoleMenuMapping");

            migrationBuilder.AddForeignKey(
                name: "FK_RoleMenuMapping_Menu_MenuId",
                table: "RoleMenuMapping",
                column: "MenuId",
                principalTable: "Menu",
                principalColumn: "MenuId",
                onDelete: ReferentialAction.Restrict); // or Cascade
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
             
            migrationBuilder.DropForeignKey(
                name: "FK_RoleMenuMapping_Menu_MenuId",
                table: "RoleMenuMapping");

            migrationBuilder.AddForeignKey(
                name: "FK_RoleMenuMapping_Menu_MenuId",
                table: "RoleMenuMapping",
                column: "MenuId",
                principalTable: "Menu",
                principalColumn: "MenuId",
                onDelete: ReferentialAction.Restrict);
        }

    }
}
