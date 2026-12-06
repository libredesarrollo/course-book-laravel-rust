import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Shop\CartController::index
* @see app/Http/Controllers/Shop/CartController.php:69
* @route '/shop'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/shop',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Shop\CartController::index
* @see app/Http/Controllers/Shop/CartController.php:69
* @route '/shop'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Shop\CartController::index
* @see app/Http/Controllers/Shop/CartController.php:69
* @route '/shop'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Shop\CartController::index
* @see app/Http/Controllers/Shop/CartController.php:69
* @route '/shop'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Shop\CartController::index
* @see app/Http/Controllers/Shop/CartController.php:69
* @route '/shop'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Shop\CartController::index
* @see app/Http/Controllers/Shop/CartController.php:69
* @route '/shop'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Shop\CartController::index
* @see app/Http/Controllers/Shop/CartController.php:69
* @route '/shop'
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
* @see \App\Http\Controllers\Shop\CartController::add
* @see app/Http/Controllers/Shop/CartController.php:12
* @route '/shop/add/{post}/{count}'
*/
export const add = (args: { post: number | { id: number }, count: string | number } | [post: number | { id: number }, count: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: add.url(args, options),
    method: 'post',
})

add.definition = {
    methods: ["post"],
    url: '/shop/add/{post}/{count}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Shop\CartController::add
* @see app/Http/Controllers/Shop/CartController.php:12
* @route '/shop/add/{post}/{count}'
*/
add.url = (args: { post: number | { id: number }, count: string | number } | [post: number | { id: number }, count: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            post: args[0],
            count: args[1],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        post: typeof args.post === 'object'
        ? args.post.id
        : args.post,
        count: args.count,
    }

    return add.definition.url
            .replace('{post}', parsedArgs.post.toString())
            .replace('{count}', parsedArgs.count.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Shop\CartController::add
* @see app/Http/Controllers/Shop/CartController.php:12
* @route '/shop/add/{post}/{count}'
*/
add.post = (args: { post: number | { id: number }, count: string | number } | [post: number | { id: number }, count: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: add.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Shop\CartController::add
* @see app/Http/Controllers/Shop/CartController.php:12
* @route '/shop/add/{post}/{count}'
*/
const addForm = (args: { post: number | { id: number }, count: string | number } | [post: number | { id: number }, count: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: add.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Shop\CartController::add
* @see app/Http/Controllers/Shop/CartController.php:12
* @route '/shop/add/{post}/{count}'
*/
addForm.post = (args: { post: number | { id: number }, count: string | number } | [post: number | { id: number }, count: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: add.url(args, options),
    method: 'post',
})

add.form = addForm

const shop = {
    index: Object.assign(index, index),
    add: Object.assign(add, add),
}

export default shop