import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Contact\GeneralController::create
* @see app/Http/Controllers/Contact/GeneralController.php:12
* @route '/contact/contact-general/create'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/contact/contact-general/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Contact\GeneralController::create
* @see app/Http/Controllers/Contact/GeneralController.php:12
* @route '/contact/contact-general/create'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Contact\GeneralController::create
* @see app/Http/Controllers/Contact/GeneralController.php:12
* @route '/contact/contact-general/create'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\GeneralController::create
* @see app/Http/Controllers/Contact/GeneralController.php:12
* @route '/contact/contact-general/create'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Contact\GeneralController::create
* @see app/Http/Controllers/Contact/GeneralController.php:12
* @route '/contact/contact-general/create'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\GeneralController::create
* @see app/Http/Controllers/Contact/GeneralController.php:12
* @route '/contact/contact-general/create'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\GeneralController::create
* @see app/Http/Controllers/Contact/GeneralController.php:12
* @route '/contact/contact-general/create'
*/
createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

create.form = createForm

/**
* @see \App\Http\Controllers\Contact\GeneralController::store
* @see app/Http/Controllers/Contact/GeneralController.php:19
* @route '/contact/contact-general'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/contact/contact-general',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Contact\GeneralController::store
* @see app/Http/Controllers/Contact/GeneralController.php:19
* @route '/contact/contact-general'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Contact\GeneralController::store
* @see app/Http/Controllers/Contact/GeneralController.php:19
* @route '/contact/contact-general'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Contact\GeneralController::store
* @see app/Http/Controllers/Contact/GeneralController.php:19
* @route '/contact/contact-general'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Contact\GeneralController::store
* @see app/Http/Controllers/Contact/GeneralController.php:19
* @route '/contact/contact-general'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Contact\GeneralController::edit
* @see app/Http/Controllers/Contact/GeneralController.php:26
* @route '/contact/contact-general/{contact_general}/edit'
*/
export const edit = (args: { contact_general: number | { id: number } } | [contact_general: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/contact/contact-general/{contact_general}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Contact\GeneralController::edit
* @see app/Http/Controllers/Contact/GeneralController.php:26
* @route '/contact/contact-general/{contact_general}/edit'
*/
edit.url = (args: { contact_general: number | { id: number } } | [contact_general: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { contact_general: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { contact_general: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            contact_general: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        contact_general: typeof args.contact_general === 'object'
        ? args.contact_general.id
        : args.contact_general,
    }

    return edit.definition.url
            .replace('{contact_general}', parsedArgs.contact_general.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Contact\GeneralController::edit
* @see app/Http/Controllers/Contact/GeneralController.php:26
* @route '/contact/contact-general/{contact_general}/edit'
*/
edit.get = (args: { contact_general: number | { id: number } } | [contact_general: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\GeneralController::edit
* @see app/Http/Controllers/Contact/GeneralController.php:26
* @route '/contact/contact-general/{contact_general}/edit'
*/
edit.head = (args: { contact_general: number | { id: number } } | [contact_general: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Contact\GeneralController::edit
* @see app/Http/Controllers/Contact/GeneralController.php:26
* @route '/contact/contact-general/{contact_general}/edit'
*/
const editForm = (args: { contact_general: number | { id: number } } | [contact_general: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\GeneralController::edit
* @see app/Http/Controllers/Contact/GeneralController.php:26
* @route '/contact/contact-general/{contact_general}/edit'
*/
editForm.get = (args: { contact_general: number | { id: number } } | [contact_general: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\GeneralController::edit
* @see app/Http/Controllers/Contact/GeneralController.php:26
* @route '/contact/contact-general/{contact_general}/edit'
*/
editForm.head = (args: { contact_general: number | { id: number } } | [contact_general: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

edit.form = editForm

/**
* @see \App\Http\Controllers\Contact\GeneralController::update
* @see app/Http/Controllers/Contact/GeneralController.php:47
* @route '/contact/contact-general/{contact_general}'
*/
export const update = (args: { contact_general: number | { id: number } } | [contact_general: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/contact/contact-general/{contact_general}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Contact\GeneralController::update
* @see app/Http/Controllers/Contact/GeneralController.php:47
* @route '/contact/contact-general/{contact_general}'
*/
update.url = (args: { contact_general: number | { id: number } } | [contact_general: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { contact_general: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { contact_general: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            contact_general: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        contact_general: typeof args.contact_general === 'object'
        ? args.contact_general.id
        : args.contact_general,
    }

    return update.definition.url
            .replace('{contact_general}', parsedArgs.contact_general.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Contact\GeneralController::update
* @see app/Http/Controllers/Contact/GeneralController.php:47
* @route '/contact/contact-general/{contact_general}'
*/
update.put = (args: { contact_general: number | { id: number } } | [contact_general: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Contact\GeneralController::update
* @see app/Http/Controllers/Contact/GeneralController.php:47
* @route '/contact/contact-general/{contact_general}'
*/
update.patch = (args: { contact_general: number | { id: number } } | [contact_general: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\Contact\GeneralController::update
* @see app/Http/Controllers/Contact/GeneralController.php:47
* @route '/contact/contact-general/{contact_general}'
*/
const updateForm = (args: { contact_general: number | { id: number } } | [contact_general: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Contact\GeneralController::update
* @see app/Http/Controllers/Contact/GeneralController.php:47
* @route '/contact/contact-general/{contact_general}'
*/
updateForm.put = (args: { contact_general: number | { id: number } } | [contact_general: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Contact\GeneralController::update
* @see app/Http/Controllers/Contact/GeneralController.php:47
* @route '/contact/contact-general/{contact_general}'
*/
updateForm.patch = (args: { contact_general: number | { id: number } } | [contact_general: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

const contactGeneral = {
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
}

export default contactGeneral