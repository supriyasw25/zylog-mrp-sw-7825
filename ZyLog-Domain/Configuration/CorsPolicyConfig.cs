using Microsoft.Extensions.DependencyInjection;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;

namespace Zylog_Domain.Configuration;

public static class Startup
{
    private const string CorsPolicy = nameof(CorsPolicy);
    public static IServiceCollection AddCorsPolicy(this IServiceCollection services, IWebHostEnvironment env)
    {
        return services.AddCors(options =>
        {
            options.AddPolicy(CorsPolicy,
                builder =>
                {
                    builder.AllowAnyOrigin()
                           .AllowAnyMethod()
                           .AllowAnyHeader();
                });
        });

    }

    public static IApplicationBuilder UseCorsPolicy(this IApplicationBuilder app) =>
        app.UseCors(CorsPolicy);

}
