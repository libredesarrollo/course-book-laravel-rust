import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\LocalizationController::index
* @see app/Http/Controllers/LocalizationController.php:9
* @route '/localization'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/localization',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LocalizationController::index
* @see app/Http/Controllers/LocalizationController.php:9
* @route '/localization'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\LocalizationController::index
* @see app/Http/Controllers/LocalizationController.php:9
* @route '/localization'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\LocalizationController::index
* @see app/Http/Controllers/LocalizationController.php:9
* @route '/localization'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\LocalizationController::index
* @see app/Http/Controllers/LocalizationController.php:9
* @route '/localization'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\LocalizationController::index
* @see app/Http/Controllers/LocalizationController.php:9
* @route '/localization'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\LocalizationController::index
* @see app/Http/Controllers/LocalizationController.php:9
* @route '/localization'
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

const localization = {
    index: Object.assign(index, index),
}

export default localization