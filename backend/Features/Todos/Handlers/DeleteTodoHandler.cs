using MediatR;

namespace TodoApi.Features.Todos.Handlers;

public class DeleteTodoHandler : IRequestHandler<DeleteTodoHandler.Request, DeleteTodoHandler.Response>
{
    public record Request(string Id) : IRequest<Response>;
    public record Response();

    private readonly ITodoRepository _repository;

    public DeleteTodoHandler(ITodoRepository repository)
    {
        _repository = repository;
    }

    public async Task<Response> Handle(Request request, CancellationToken cancellationToken)
    {
        await _repository.DeleteAsync(request.Id);
        return new Response();
    }
}
