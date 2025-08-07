using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Zylog_Domain.Migrations
{
    /// <inheritdoc />
    public partial class updateusermaster : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_RoleMenuMapping_AspNetRoles_RoleId",
                table: "RoleMenuMapping");

            migrationBuilder.DropForeignKey(
                name: "FK_RoleMenuMapping_Menu_MenuId",
                table: "RoleMenuMapping");

            //migrationBuilder.AddColumn<int>(
            //    name: "AppRoleId",
            //    table: "RoleMenuMapping",
            //    type: "int",
            //    nullable: true);

            //migrationBuilder.AddColumn<int>(
            //    name: "MenuId1",
            //    table: "RoleMenuMapping",
            //    type: "int",
            //    nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "UsertypeId",
                table: "AspNetUsers",
                type: "int",
                nullable: true);

            //migrationBuilder.CreateIndex(
            //    name: "IX_RoleMenuMapping_AppRoleId",
            //    table: "RoleMenuMapping",
            //    column: "AppRoleId");

            //migrationBuilder.CreateIndex(
            //    name: "IX_RoleMenuMapping_MenuId1",
            //    table: "RoleMenuMapping",
            //    column: "MenuId1");

            migrationBuilder.CreateIndex(
                name: "IX_AspNetUsers_UsertypeId",
                table: "AspNetUsers",
                column: "UsertypeId");

            migrationBuilder.AddForeignKey(
                name: "FK_AspNetUsers_UserType_UsertypeId",
                table: "AspNetUsers",
                column: "UsertypeId",
                principalTable: "UserType",
                principalColumn: "UserTypeId",
                onDelete: ReferentialAction.Restrict);

            //migrationBuilder.AddForeignKey(
            //    name: "FK_RoleMenuMapping_AspNetRoles_AppRoleId",
            //    table: "RoleMenuMapping",
            //    column: "AppRoleId",
            //    principalTable: "AspNetRoles",
            //    principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_RoleMenuMapping_AspNetRoles_RoleId",
                table: "RoleMenuMapping",
                column: "RoleId",
                principalTable: "AspNetRoles",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_RoleMenuMapping_Menu_MenuId",
                table: "RoleMenuMapping",
                column: "MenuId",
                principalTable: "Menu",
                principalColumn: "MenuId",
                onDelete: ReferentialAction.Restrict);

            //migrationBuilder.AddForeignKey(
            //    name: "FK_RoleMenuMapping_Menu_MenuId1",
            //    table: "RoleMenuMapping",
            //    column: "MenuId1",
            //    principalTable: "Menu",
            //    principalColumn: "MenuId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_AspNetUsers_UserType_UsertypeId",
                table: "AspNetUsers");

            //migrationBuilder.DropForeignKey(
            //    name: "FK_RoleMenuMapping_AspNetRoles_AppRoleId",
            //    table: "RoleMenuMapping");

            migrationBuilder.DropForeignKey(
                name: "FK_RoleMenuMapping_AspNetRoles_RoleId",
                table: "RoleMenuMapping");

            migrationBuilder.DropForeignKey(
                name: "FK_RoleMenuMapping_Menu_MenuId",
                table: "RoleMenuMapping");

            //migrationBuilder.DropForeignKey(
            //    name: "FK_RoleMenuMapping_Menu_MenuId1",
            //    table: "RoleMenuMapping");

            //migrationBuilder.DropIndex(
            //    name: "IX_RoleMenuMapping_AppRoleId",
            //    table: "RoleMenuMapping");

            //migrationBuilder.DropIndex(
            //    name: "IX_RoleMenuMapping_MenuId1",
            //    table: "RoleMenuMapping");

            migrationBuilder.DropIndex(
                name: "IX_AspNetUsers_UsertypeId",
                table: "AspNetUsers");

            //migrationBuilder.DropColumn(
            //    name: "AppRoleId",
            //    table: "RoleMenuMapping");

            //migrationBuilder.DropColumn(
            //    name: "MenuId1",
            //    table: "RoleMenuMapping");

            migrationBuilder.DropColumn(
                name: "UsertypeId",
                table: "AspNetUsers");

            migrationBuilder.AddForeignKey(
                name: "FK_RoleMenuMapping_AspNetRoles_RoleId",
                table: "RoleMenuMapping",
                column: "RoleId",
                principalTable: "AspNetRoles",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_RoleMenuMapping_Menu_MenuId",
                table: "RoleMenuMapping",
                column: "MenuId",
                principalTable: "Menu",
                principalColumn: "MenuId",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
