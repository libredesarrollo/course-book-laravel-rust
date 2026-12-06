import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Contact\DetailController::create
* @see app/Http/Controllers/Contact/DetailController.php:11
* @route '/contact/contact-detail/create'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/contact/contact-detail/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Contact\DetailController::create
* @see app/Http/Controllers/Contact/DetailController.php:11
* @route '/contact/contact-detail/create'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Contact\DetailController::create
* @see app/Http/Controllers/Contact/DetailController.php:11
* @route '/contact/contact-detail/create'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\DetailController::create
* @see app/Http/Controllers/Contact/DetailController.php:11
* @route '/contact/contact-detail/create'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Contact\DetailController::create
* @see app/Http/Controllers/Contact/DetailController.php:11
* @route '/contact/contact-detail/create'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\DetailController::create
* @see app/Http/Controllers/Contact/DetailController.php:11
* @route '/contact/contact-detail/create'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\DetailController::create
* @see app/Http/Controllers/Contact/DetailController.php:11
* @route '/contact/contact-detail/create'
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
* @see \App\Http\Controllers\Contact\DetailController::store
* @see app/Http/Controllers/Contact/DetailController.php:16
* @route '/contact/contact-detail'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/contact/contact-detail',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Contact\DetailController::store
* @see app/Http/Controllers/Contact/DetailController.php:16
* @route '/contact/contact-detail'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Contact\DetailController::store
* @see app/Http/Controllers/Contact/DetailController.php:16
* @route '/contact/contact-detail'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Contact\DetailController::store
* @see app/Http/Controllers/Contact/DetailController.php:16
* @route '/contact/contact-detail'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Contact\DetailController::store
* @see app/Http/Controllers/Contact/DetailController.php:16
* @route '/contact/contact-detail'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Contact\DetailController::edit
* @see app/Http/Controllers/Contact/DetailController.php:21
* @route '/contact/contact-detail/{contact_detail}/edit'
*/
export const edit = (args: { contact_detail: number | { id: number } } | [contact_detail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/contact/contact-detail/{contact_detail}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Contact\DetailController::edit
* @see app/Http/Controllers/Contact/DetailController.php:21
* @route '/contact/contact-detail/{contact_detail}/edit'
*/
edit.url = (args: { contact_detail: number | { id: number } } | [contact_detail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { contact_detail: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { contact_detail: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            contact_detail: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        contact_detail: typeof args.contact_detail === 'object'
        ? args.contact_detail.id
        : args.contact_detail,
    }

    return edit.definition.url
            .replace('{contact_detail}', parsedArgs.contact_detail.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Contact\DetailController::edit
* @see app/Http/Controllers/Contact/DetailController.php:21
* @route '/contact/contact-detail/{contact_detail}/edit'
*/
edit.get = (args: { contact_detail: number | { id: number } } | [contact_detail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\DetailController::edit
* @see app/Http/Controllers/Contact/DetailController.php:21
* @route '/contact/contact-detail/{contact_detail}/edit'
*/
edit.head = (args: { contact_detail: number | { id: number } } | [contact_detail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Contact\DetailController::edit
* @see app/Http/Controllers/Contact/DetailController.php:21
* @route '/contact/contact-detail/{contact_detail}/edit'
*/
const editForm = (args: { contact_detail: number | { id: number } } | [contact_detail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\DetailController::edit
* @see app/Http/Controllers/Contact/DetailController.php:21
* @route '/contact/contact-detail/{contact_detail}/edit'
*/
editForm.get = (args: { contact_detail: number | { id: number } } | [contact_detail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\DetailController::edit
* @see app/Http/Controllers/Contact/DetailController.php:21
* @route '/contact/contact-detail/{contact_detail}/edit'
*/
editForm.head = (args: { contact_detail: number | { id: number } } | [contact_detail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Contact\DetailController::update
* @see app/Http/Controllers/Contact/DetailController.php:26
* @route '/contact/contact-detail/{contact_detail}'
*/
export const update = (args: { contact_detail: number | { id: number } } | [contact_detail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/contact/contact-detail/{contact_detail}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Contact\DetailController::update
* @see app/Http/Controllers/Contact/DetailController.php:26
* @route '/contact/contact-detail/{contact_detail}'
*/
update.url = (args: { contact_detail: number | { id: number } } | [contact_detail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { contact_detail: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { contact_detail: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            contact_detail: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        contact_detail: typeof args.contact_detail === 'object'
        ? args.contact_detail.id
        : args.contact_detail,
    }

    return update.definition.url
            .replace('{contact_detail}', parsedArgs.contact_detail.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Contact\DetailController::update
* @see app/Http/Controllers/Contact/DetailController.php:26
* @route '/contact/contact-detail/{contact_detail}'
*/
update.put = (args: { contact_detail: number | { id: number } } | [contact_detail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Contact\DetailController::update
* @see app/Http/Controllers/Contact/DetailController.php:26
* @route '/contact/contact-detail/{contact_detail}'
*/
update.patch = (args: { contact_detail: number | { id: number } } | [contact_detail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\Contact\DetailController::update
* @see app/Http/Controllers/Contact/DetailController.php:26
* @route '/contact/contact-detail/{contact_detail}'
*/
const updateForm = (args: { contact_detail: number | { id: number } } | [contact_detail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Contact\DetailController::update
* @see app/Http/Controllers/Contact/DetailController.php:26
* @route '/contact/contact-detail/{contact_detail}'
*/
updateForm.put = (args: { contact_detail: number | { id: number } } | [contact_detail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Contact\DetailController::update
* @see app/Http/Controllers/Contact/DetailController.php:26
* @route '/contact/contact-detail/{contact_detail}'
*/
updateForm.patch = (args: { contact_detail: number | { id: number } } | [contact_detail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

const contactDetail = {
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
}

export default contactDetail