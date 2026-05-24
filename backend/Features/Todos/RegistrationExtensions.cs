using Microsoft.Extensions.DependencyInjection;

namespace TodoApi.Features.Todos;

public static class RegistrationExtensions
{
    public static IServiceCollection AddTodosFeature(this IServiceCollection services)
    {
        services.AddScoped<ITodoRepository, TodoRepository>();
        return services;
    }
}
