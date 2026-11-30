export default function createCrudModel(delegate, options = {}) {
    const queryOptions = options.include ? { include: options.include } : undefined;

    return class CrudModel {
        static criar(data) {
            return delegate.create({ data, ...(queryOptions || {}) });
        }

        static buscarTodos() {
            return delegate.findMany(queryOptions);
        }

        static buscarPorId(id) {
            return delegate.findUnique({ where: { id }, ...(queryOptions || {}) });
        }

        static atualizar(id, data) {
            return delegate.update({ where: { id }, data, ...(queryOptions || {}) });
        }

        static deletar(id) {
            return delegate.delete({ where: { id } });
        }
    };
}
