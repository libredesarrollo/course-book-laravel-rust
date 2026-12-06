import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\EventDemoController::index
* @see app/Http/Controllers/EventDemoController.php:13
* @route '/event-demo'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/event-demo',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\EventDemoController::index
* @see app/Http/Controllers/EventDemoController.php:13
* @route '/event-demo'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\EventDemoController::index
* @see app/Http/Controllers/EventDemoController.php:13
* @route '/event-demo'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\EventDemoController::index
* @see app/Http/Controllers/EventDemoController.php:13
* @route '/event-demo'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\EventDemoController::index
* @see app/Http/Controllers/EventDemoController.php:13
* @route '/event-demo'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\EventDemoController::index
* @see app/Http/Controllers/EventDemoController.php:13
* @route '/event-demo'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\EventDemoController::index
* @see app/Http/Controllers/EventDemoController.php:13
* @route '/event-demo'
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
* @see \App\Http\Controllers\EventDemoController::slow
* @see app/Http/Controllers/EventDemoController.php:22
* @route '/event-demo/slow'
*/
export const slow = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: slow.url(options),
    method: 'get',
})

slow.definition = {
    methods: ["get","head"],
    url: '/event-demo/slow',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\EventDemoController::slow
* @see app/Http/Controllers/EventDemoController.php:22
* @route '/event-demo/slow'
*/
slow.url = (options?: RouteQueryOptions) => {
    return slow.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\EventDemoController::slow
* @see app/Http/Controllers/EventDemoController.php:22
* @route '/event-demo/slow'
*/
slow.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: slow.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\EventDemoController::slow
* @see app/Http/Controllers/EventDemoController.php:22
* @route '/event-demo/slow'
*/
slow.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: slow.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\EventDemoController::slow
* @see app/Http/Controllers/EventDemoController.php:22
* @route '/event-demo/slow'
*/
const slowForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: slow.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\EventDemoController::slow
* @see app/Http/Controllers/EventDemoController.php:22
* @route '/event-demo/slow'
*/
slowForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: slow.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\EventDemoController::slow
* @see app/Http/Controllers/EventDemoController.php:22
* @route '/event-demo/slow'
*/
slowForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: slow.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

slow.form = slowForm

/**
* @see \App\Http\Controllers\EventDemoController::error
* @see app/Http/Controllers/EventDemoController.php:35
* @route '/event-demo/error'
*/
export const error = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: error.url(options),
    method: 'get',
})

error.definition = {
    methods: ["get","head"],
    url: '/event-demo/error',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\EventDemoController::error
* @see app/Http/Controllers/EventDemoController.php:35
* @route '/event-demo/error'
*/
error.url = (options?: RouteQueryOptions) => {
    return error.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\EventDemoController::error
* @see app/Http/Controllers/EventDemoController.php:35
* @route '/event-demo/error'
*/
error.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: error.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\EventDemoController::error
* @see app/Http/Controllers/EventDemoController.php:35
* @route '/event-demo/error'
*/
error.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: error.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\EventDemoController::error
* @see app/Http/Controllers/EventDemoController.php:35
* @route '/event-demo/error'
*/
const errorForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: error.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\EventDemoController::error
* @see app/Http/Controllers/EventDemoController.php:35
* @route '/event-demo/error'
*/
errorForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: error.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\EventDemoController::error
* @see app/Http/Controllers/EventDemoController.php:35
* @route '/event-demo/error'
*/
errorForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: error.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

error.form = errorForm

/**
* @see \App\Http\Controllers\EventDemoController::upload
* @see app/Http/Controllers/EventDemoController.php:43
* @route '/event-demo/upload'
*/
export const upload = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: upload.url(options),
    method: 'post',
})

upload.definition = {
    methods: ["post"],
    url: '/event-demo/upload',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\EventDemoController::upload
* @see app/Http/Controllers/EventDemoController.php:43
* @route '/event-demo/upload'
*/
upload.url = (options?: RouteQueryOptions) => {
    return upload.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\EventDemoController::upload
* @see app/Http/Controllers/EventDemoController.php:43
* @route '/event-demo/upload'
*/
upload.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: upload.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\EventDemoController::upload
* @see app/Http/Controllers/EventDemoController.php:43
* @route '/event-demo/upload'
*/
const uploadForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: upload.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\EventDemoController::upload
* @see app/Http/Controllers/EventDemoController.php:43
* @route '/event-demo/upload'
*/
uploadForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: upload.url(options),
    method: 'post',
})

upload.form = uploadForm

const eventDemo = {
    index: Object.assign(index, index),
    slow: Object.assign(slow, slow),
    error: Object.assign(error, error),
    upload: Object.assign(upload, upload),
}

export default eventDemo