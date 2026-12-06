import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Contact\CompanyController::create
* @see app/Http/Controllers/Contact/CompanyController.php:11
* @route '/contact/contact-company/create'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/contact/contact-company/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Contact\CompanyController::create
* @see app/Http/Controllers/Contact/CompanyController.php:11
* @route '/contact/contact-company/create'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Contact\CompanyController::create
* @see app/Http/Controllers/Contact/CompanyController.php:11
* @route '/contact/contact-company/create'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\CompanyController::create
* @see app/Http/Controllers/Contact/CompanyController.php:11
* @route '/contact/contact-company/create'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Contact\CompanyController::create
* @see app/Http/Controllers/Contact/CompanyController.php:11
* @route '/contact/contact-company/create'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\CompanyController::create
* @see app/Http/Controllers/Contact/CompanyController.php:11
* @route '/contact/contact-company/create'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\CompanyController::create
* @see app/Http/Controllers/Contact/CompanyController.php:11
* @route '/contact/contact-company/create'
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
* @see \App\Http\Controllers\Contact\CompanyController::store
* @see app/Http/Controllers/Contact/CompanyController.php:16
* @route '/contact/contact-company'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/contact/contact-company',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Contact\CompanyController::store
* @see app/Http/Controllers/Contact/CompanyController.php:16
* @route '/contact/contact-company'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Contact\CompanyController::store
* @see app/Http/Controllers/Contact/CompanyController.php:16
* @route '/contact/contact-company'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Contact\CompanyController::store
* @see app/Http/Controllers/Contact/CompanyController.php:16
* @route '/contact/contact-company'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Contact\CompanyController::store
* @see app/Http/Controllers/Contact/CompanyController.php:16
* @route '/contact/contact-company'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Contact\CompanyController::edit
* @see app/Http/Controllers/Contact/CompanyController.php:21
* @route '/contact/contact-company/{contact_company}/edit'
*/
export const edit = (args: { contact_company: number | { id: number } } | [contact_company: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/contact/contact-company/{contact_company}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Contact\CompanyController::edit
* @see app/Http/Controllers/Contact/CompanyController.php:21
* @route '/contact/contact-company/{contact_company}/edit'
*/
edit.url = (args: { contact_company: number | { id: number } } | [contact_company: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { contact_company: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { contact_company: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            contact_company: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        contact_company: typeof args.contact_company === 'object'
        ? args.contact_company.id
        : args.contact_company,
    }

    return edit.definition.url
            .replace('{contact_company}', parsedArgs.contact_company.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Contact\CompanyController::edit
* @see app/Http/Controllers/Contact/CompanyController.php:21
* @route '/contact/contact-company/{contact_company}/edit'
*/
edit.get = (args: { contact_company: number | { id: number } } | [contact_company: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\CompanyController::edit
* @see app/Http/Controllers/Contact/CompanyController.php:21
* @route '/contact/contact-company/{contact_company}/edit'
*/
edit.head = (args: { contact_company: number | { id: number } } | [contact_company: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Contact\CompanyController::edit
* @see app/Http/Controllers/Contact/CompanyController.php:21
* @route '/contact/contact-company/{contact_company}/edit'
*/
const editForm = (args: { contact_company: number | { id: number } } | [contact_company: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\CompanyController::edit
* @see app/Http/Controllers/Contact/CompanyController.php:21
* @route '/contact/contact-company/{contact_company}/edit'
*/
editForm.get = (args: { contact_company: number | { id: number } } | [contact_company: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\CompanyController::edit
* @see app/Http/Controllers/Contact/CompanyController.php:21
* @route '/contact/contact-company/{contact_company}/edit'
*/
editForm.head = (args: { contact_company: number | { id: number } } | [contact_company: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Contact\CompanyController::update
* @see app/Http/Controllers/Contact/CompanyController.php:26
* @route '/contact/contact-company/{contact_company}'
*/
export const update = (args: { contact_company: number | { id: number } } | [contact_company: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/contact/contact-company/{contact_company}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Contact\CompanyController::update
* @see app/Http/Controllers/Contact/CompanyController.php:26
* @route '/contact/contact-company/{contact_company}'
*/
update.url = (args: { contact_company: number | { id: number } } | [contact_company: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { contact_company: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { contact_company: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            contact_company: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        contact_company: typeof args.contact_company === 'object'
        ? args.contact_company.id
        : args.contact_company,
    }

    return update.definition.url
            .replace('{contact_company}', parsedArgs.contact_company.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Contact\CompanyController::update
* @see app/Http/Controllers/Contact/CompanyController.php:26
* @route '/contact/contact-company/{contact_company}'
*/
update.put = (args: { contact_company: number | { id: number } } | [contact_company: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Contact\CompanyController::update
* @see app/Http/Controllers/Contact/CompanyController.php:26
* @route '/contact/contact-company/{contact_company}'
*/
update.patch = (args: { contact_company: number | { id: number } } | [contact_company: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\Contact\CompanyController::update
* @see app/Http/Controllers/Contact/CompanyController.php:26
* @route '/contact/contact-company/{contact_company}'
*/
const updateForm = (args: { contact_company: number | { id: number } } | [contact_company: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Contact\CompanyController::update
* @see app/Http/Controllers/Contact/CompanyController.php:26
* @route '/contact/contact-company/{contact_company}'
*/
updateForm.put = (args: { contact_company: number | { id: number } } | [contact_company: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Contact\CompanyController::update
* @see app/Http/Controllers/Contact/CompanyController.php:26
* @route '/contact/contact-company/{contact_company}'
*/
updateForm.patch = (args: { contact_company: number | { id: number } } | [contact_company: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

const contactCompany = {
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
}

export default contactCompany