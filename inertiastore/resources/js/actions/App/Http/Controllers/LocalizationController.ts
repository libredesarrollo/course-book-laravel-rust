import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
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

/**
* @see \App\Http\Controllers\LocalizationController::changeLanguage
* @see app/Http/Controllers/LocalizationController.php:19
* @route '/localization/lang/{locale}'
*/
export const changeLanguage = (args: { locale: string | number } | [locale: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: changeLanguage.url(args, options),
    method: 'get',
})

changeLanguage.definition = {
    methods: ["get","head"],
    url: '/localization/lang/{locale}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LocalizationController::changeLanguage
* @see app/Http/Controllers/LocalizationController.php:19
* @route '/localization/lang/{locale}'
*/
changeLanguage.url = (args: { locale: string | number } | [locale: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { locale: args }
    }

    if (Array.isArray(args)) {
        args = {
            locale: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        locale: args.locale,
    }

    return changeLanguage.definition.url
            .replace('{locale}', parsedArgs.locale.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\LocalizationController::changeLanguage
* @see app/Http/Controllers/LocalizationController.php:19
* @route '/localization/lang/{locale}'
*/
changeLanguage.get = (args: { locale: string | number } | [locale: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: changeLanguage.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\LocalizationController::changeLanguage
* @see app/Http/Controllers/LocalizationController.php:19
* @route '/localization/lang/{locale}'
*/
changeLanguage.head = (args: { locale: string | number } | [locale: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: changeLanguage.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\LocalizationController::changeLanguage
* @see app/Http/Controllers/LocalizationController.php:19
* @route '/localization/lang/{locale}'
*/
const changeLanguageForm = (args: { locale: string | number } | [locale: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: changeLanguage.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\LocalizationController::changeLanguage
* @see app/Http/Controllers/LocalizationController.php:19
* @route '/localization/lang/{locale}'
*/
changeLanguageForm.get = (args: { locale: string | number } | [locale: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: changeLanguage.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\LocalizationController::changeLanguage
* @see app/Http/Controllers/LocalizationController.php:19
* @route '/localization/lang/{locale}'
*/
changeLanguageForm.head = (args: { locale: string | number } | [locale: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: changeLanguage.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

changeLanguage.form = changeLanguageForm

const LocalizationController = { index, changeLanguage }

export default LocalizationController