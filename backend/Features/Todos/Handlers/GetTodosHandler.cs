using MediatR;
using TodoApi.Features.Todos.Models;

namespace TodoApi.Features.Todos.Handlers;

public class GetTodosHandler : IRequestHandler<GetTodosHandler.Request, GetTodosHandler.Response>
{
    public record Request() : IRequest<Response>;
    public record Response(IEnumerable<TodoItem> Todos);

    private readonly ITodoRepository _repository;

    public GetTodosHandler(ITodoRepository repository)
    {
        _repository = repository;
    }

    public async Task<Response> Handle(Request request, CancellationToken cancellationToken)
    {
        var todos = await _repository.GetAllAsync();
        return new Response(todos);
    }
}
