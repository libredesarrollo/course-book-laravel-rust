import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults, validateParameters } from './../../wayfinder'
/**
* @see \App\Http\Controllers\TodoController::index
* @see app/Http/Controllers/TodoController.php:11
* @route '/todo'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/todo',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\TodoController::index
* @see app/Http/Controllers/TodoController.php:11
* @route '/todo'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\TodoController::index
* @see app/Http/Controllers/TodoController.php:11
* @route '/todo'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TodoController::index
* @see app/Http/Controllers/TodoController.php:11
* @route '/todo'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\TodoController::index
* @see app/Http/Controllers/TodoController.php:11
* @route '/todo'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TodoController::index
* @see app/Http/Controllers/TodoController.php:11
* @route '/todo'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TodoController::index
* @see app/Http/Controllers/TodoController.php:11
* @route '/todo'
*/
indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

/**
* @see \App\Http\Controllers\TodoController::store
* @see app/Http/Controllers/TodoController.php:18
* @route '/todo/store'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/todo/store',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\TodoController::store
* @see app/Http/Controllers/TodoController.php:18
* @route '/todo/store'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\TodoController::store
* @see app/Http/Controllers/TodoController.php:18
* @route '/todo/store'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\TodoController::store
* @see app/Http/Controllers/TodoController.php:18
* @route '/todo/store'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\TodoController::store
* @see app/Http/Controllers/TodoController.php:18
* @route '/todo/store'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\TodoController::update
* @see app/Http/Controllers/TodoController.php:35
* @route '/todo/update/{todo}'
*/
export const update = (args: { todo: number | { id: number } } | [todo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/todo/update/{todo}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\TodoController::update
* @see app/Http/Controllers/TodoController.php:35
* @route '/todo/update/{todo}'
*/
update.url = (args: { todo: number | { id: number } } | [todo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { todo: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { todo: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            todo: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        todo: typeof args.todo === 'object'
        ? args.todo.id
        : args.todo,
    }

    return update.definition.url
            .replace('{todo}', parsedArgs.todo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\TodoController::update
* @see app/Http/Controllers/TodoController.php:35
* @route '/todo/update/{todo}'
*/
update.put = (args: { todo: number | { id: number } } | [todo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\TodoController::update
* @see app/Http/Controllers/TodoController.php:35
* @route '/todo/update/{todo}'
*/
const updateForm = (args: { todo: number | { id: number } } | [todo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\TodoController::update
* @see app/Http/Controllers/TodoController.php:35
* @route '/todo/update/{todo}'
*/
updateForm.put = (args: { todo: number | { id: number } } | [todo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

/**
* @see \App\Http\Controllers\TodoController::destroy
* @see app/Http/Controllers/TodoController.php:48
* @route '/todo/destroy/{todo?}'
*/
export const destroy = (args?: { todo?: number | { id: number } } | [todo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/todo/destroy/{todo?}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\TodoController::destroy
* @see app/Http/Controllers/TodoController.php:48
* @route '/todo/destroy/{todo?}'
*/
destroy.url = (args?: { todo?: number | { id: number } } | [todo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { todo: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { todo: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            todo: args[0],
        }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
        "todo",
    ])

    const parsedArgs = {
        todo: typeof args?.todo === 'object'
        ? args.todo.id
        : args?.todo,
    }

    return destroy.definition.url
            .replace('{todo?}', parsedArgs.todo?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\TodoController::destroy
* @see app/Http/Controllers/TodoController.php:48
* @route '/todo/destroy/{todo?}'
*/
destroy.delete = (args?: { todo?: number | { id: number } } | [todo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\TodoController::destroy
* @see app/Http/Controllers/TodoController.php:48
* @route '/todo/destroy/{todo?}'
*/
const destroyForm = (args?: { todo?: number | { id: number } } | [todo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\TodoController::destroy
* @see app/Http/Controllers/TodoController.php:48
* @route '/todo/destroy/{todo?}'
*/
destroyForm.delete = (args?: { todo?: number | { id: number } } | [todo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

/**
* @see \App\Http\Controllers\TodoController::status
* @see app/Http/Controllers/TodoController.php:60
* @route '/todo/status/{todo}'
*/
export const status = (args: { todo: number | { id: number } } | [todo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: status.url(args, options),
    method: 'post',
})

status.definition = {
    methods: ["post"],
    url: '/todo/status/{todo}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\TodoController::status
* @see app/Http/Controllers/TodoController.php:60
* @route '/todo/status/{todo}'
*/
status.url = (args: { todo: number | { id: number } } | [todo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { todo: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { todo: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            todo: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        todo: typeof args.todo === 'object'
        ? args.todo.id
        : args.todo,
    }

    return status.definition.url
            .replace('{todo}', parsedArgs.todo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\TodoController::status
* @see app/Http/Controllers/TodoController.php:60
* @route '/todo/status/{todo}'
*/
status.post = (args: { todo: number | { id: number } } | [todo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: status.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\TodoController::status
* @see app/Http/Controllers/TodoController.php:60
* @route '/todo/status/{todo}'
*/
const statusForm = (args: { todo: number | { id: number } } | [todo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: status.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\TodoController::status
* @see app/Http/Controllers/TodoController.php:60
* @route '/todo/status/{todo}'
*/
statusForm.post = (args: { todo: number | { id: number } } | [todo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: status.url(args, options),
    method: 'post',
})

status.form = statusForm

/**
* @see \App\Http\Controllers\TodoController::order
* @see app/Http/Controllers/TodoController.php:81
* @route '/todo/order'
*/
export const order = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: order.url(options),
    method: 'post',
})

order.definition = {
    methods: ["post"],
    url: '/todo/order',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\TodoController::order
* @see app/Http/Controllers/TodoController.php:81
* @route '/todo/order'
*/
order.url = (options?: RouteQueryOptions) => {
    return order.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\TodoController::order
* @see app/Http/Controllers/TodoController.php:81
* @route '/todo/order'
*/
order.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: order.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\TodoController::order
* @see app/Http/Controllers/TodoController.php:81
* @route '/todo/order'
*/
const orderForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: order.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\TodoController::order
* @see app/Http/Controllers/TodoController.php:81
* @route '/todo/order'
*/
orderForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: order.url(options),
    method: 'post',
})

order.form = orderForm

const todo = {
    index: Object.assign(index, index),
    store: Object.assign(store, store),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
    status: Object.assign(status, status),
    order: Object.assign(order, order),
}

export default todo