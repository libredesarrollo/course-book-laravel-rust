import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Blog\PostController::index
* @see app/Http/Controllers/Blog/PostController.php:13
* @route '/blog'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/blog',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Blog\PostController::index
* @see app/Http/Controllers/Blog/PostController.php:13
* @route '/blog'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Blog\PostController::index
* @see app/Http/Controllers/Blog/PostController.php:13
* @route '/blog'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Blog\PostController::index
* @see app/Http/Controllers/Blog/PostController.php:13
* @route '/blog'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Blog\PostController::index
* @see app/Http/Controllers/Blog/PostController.php:13
* @route '/blog'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Blog\PostController::index
* @see app/Http/Controllers/Blog/PostController.php:13
* @route '/blog'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Blog\PostController::index
* @see app/Http/Controllers/Blog/PostController.php:13
* @route '/blog'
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
* @see \App\Http\Controllers\Blog\PostController::show
* @see app/Http/Controllers/Blog/PostController.php:52
* @route '/blog/{post}'
*/
export const show = (args: { post: string | { slug: string } } | [post: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/blog/{post}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Blog\PostController::show
* @see app/Http/Controllers/Blog/PostController.php:52
* @route '/blog/{post}'
*/
show.url = (args: { post: string | { slug: string } } | [post: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { post: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'slug' in args) {
        args = { post: args.slug }
    }

    if (Array.isArray(args)) {
        args = {
            post: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        post: typeof args.post === 'object'
        ? args.post.slug
        : args.post,
    }

    return show.definition.url
            .replace('{post}', parsedArgs.post.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Blog\PostController::show
* @see app/Http/Controllers/Blog/PostController.php:52
* @route '/blog/{post}'
*/
show.get = (args: { post: string | { slug: string } } | [post: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Blog\PostController::show
* @see app/Http/Controllers/Blog/PostController.php:52
* @route '/blog/{post}'
*/
show.head = (args: { post: string | { slug: string } } | [post: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Blog\PostController::show
* @see app/Http/Controllers/Blog/PostController.php:52
* @route '/blog/{post}'
*/
const showForm = (args: { post: string | { slug: string } } | [post: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Blog\PostController::show
* @see app/Http/Controllers/Blog/PostController.php:52
* @route '/blog/{post}'
*/
showForm.get = (args: { post: string | { slug: string } } | [post: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Blog\PostController::show
* @see app/Http/Controllers/Blog/PostController.php:52
* @route '/blog/{post}'
*/
showForm.head = (args: { post: string | { slug: string } } | [post: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

/**
* @see \App\Http\Controllers\Blog\PostController::indexinfinitescroll
* @see app/Http/Controllers/Blog/PostController.php:59
* @route '/blog/infinite-scroll/posts'
*/
export const indexinfinitescroll = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: indexinfinitescroll.url(options),
    method: 'get',
})

indexinfinitescroll.definition = {
    methods: ["get","head"],
    url: '/blog/infinite-scroll/posts',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Blog\PostController::indexinfinitescroll
* @see app/Http/Controllers/Blog/PostController.php:59
* @route '/blog/infinite-scroll/posts'
*/
indexinfinitescroll.url = (options?: RouteQueryOptions) => {
    return indexinfinitescroll.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Blog\PostController::indexinfinitescroll
* @see app/Http/Controllers/Blog/PostController.php:59
* @route '/blog/infinite-scroll/posts'
*/
indexinfinitescroll.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: indexinfinitescroll.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Blog\PostController::indexinfinitescroll
* @see app/Http/Controllers/Blog/PostController.php:59
* @route '/blog/infinite-scroll/posts'
*/
indexinfinitescroll.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: indexinfinitescroll.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Blog\PostController::indexinfinitescroll
* @see app/Http/Controllers/Blog/PostController.php:59
* @route '/blog/infinite-scroll/posts'
*/
const indexinfinitescrollForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: indexinfinitescroll.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Blog\PostController::indexinfinitescroll
* @see app/Http/Controllers/Blog/PostController.php:59
* @route '/blog/infinite-scroll/posts'
*/
indexinfinitescrollForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: indexinfinitescroll.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Blog\PostController::indexinfinitescroll
* @see app/Http/Controllers/Blog/PostController.php:59
* @route '/blog/infinite-scroll/posts'
*/
indexinfinitescrollForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: indexinfinitescroll.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

indexinfinitescroll.form = indexinfinitescrollForm

const PostController = { index, show, indexinfinitescroll }

export default PostController