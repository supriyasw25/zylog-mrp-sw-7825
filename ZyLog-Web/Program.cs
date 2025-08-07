using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using System.Text;
using Zylog_Domain.Data;
using Zylog_Domain.Entities;
using Zylog_Domain.Services;
using Zylog_Domain.Interfaces;
using Zylog_Domain.Extensions;
using Zylog_Domain.Configuration;
using Zylog_Domain.Dtos;

var builder = WebApplication.CreateBuilder(args);
ConfigurationManager configuration = builder.Configuration;
IWebHostEnvironment environment = builder.Environment;
builder.Services.AddApplicationServices(configuration)
   .AddCorsPolicy(builder.Environment);
builder.Services.AddHttpContextAccessor();
builder.Services.AddScoped<ICurrentUserService,CurrentUserService>();
builder.Services.AddScoped<IDateTime, DateTimeService>();
builder.Services.AddScoped<Zylog_Domain.Interfaces.ICompany, Zylog_Domain.Repositories.CompanyRepository>();
builder.Services.AddScoped<Zylog_Domain.Interfaces.IHelp, Zylog_Domain.Repositories.HelpRepository>();
builder.Services.AddScoped<Zylog_Domain.Interfaces.IGateEntryMatInward, Zylog_Domain.Repositories.GateEntryMatInwardRepository>();
builder.Services.AddScoped<Zylog_Domain.Interfaces.IGateEntryEmptyVehiclePickup, Zylog_Domain.Repositories.GateEntryEmptyVehiclePickupRepository>();
builder.Services.AddScoped<Zylog_Domain.Interfaces.IGateEntryOutwardForGoods, Zylog_Domain.Repositories.GateEntryOutwardForGoodsRepository>();
builder.Services.Configure<SmtpSettings>(configuration.GetSection("SmtpSettings"));
builder.Services.AddControllers();
// Add DbContext
builder.Services.AddDbContext<DataContext>(options =>
    options.UseSqlServer(configuration.GetConnectionString("DefaultConnection")));

// Identity configuration
builder.Services.AddIdentity<AppUser, AppRole>()
    .AddEntityFrameworkStores<DataContext>()
    .AddDefaultTokenProviders();

builder.Services.Configure<IdentityOptions>(options =>
{
    options.Password.RequireUppercase = false;
    options.Password.RequireNonAlphanumeric = false;
    options.Password.RequireLowercase = false;
    options.Password.RequireDigit = false;
});

// Add authentication with JWT
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.SaveToken = true;
    options.RequireHttpsMetadata = false;
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = false,
        ValidateAudience = false,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(configuration["TokenKey"])
        )
    };
});

// Add Swagger with JWT support
builder.Services.AddSwaggerGen(opt =>
{
    opt.SwaggerDoc("v1", new OpenApiInfo { Title = "MyAPI", Version = "v1" });
    opt.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        In = ParameterLocation.Header,
        Description = "Enter 'Bearer' followed by your token",
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT"
    });
    opt.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            Array.Empty<string>()
        }
    });
});

// Add controllers
builder.Services.AddControllers();

var app = builder.Build();
app.UsePathBase("/zylog-api");
// Use Swagger and Swagger UI
app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "MyAPI v1");
});

// Middleware pipeline
app.UseHttpsRedirection();
app.UseCors("CorsPolicy"); 

app.UseAuthentication(); // <-- IMPORTANT: this must be before UseAuthorization
app.UseAuthorization();

app.MapControllers();

app.Run();
