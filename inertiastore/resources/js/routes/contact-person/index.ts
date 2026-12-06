import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Contact\PersonController::create
* @see app/Http/Controllers/Contact/PersonController.php:11
* @route '/contact/contact-person/create'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/contact/contact-person/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Contact\PersonController::create
* @see app/Http/Controllers/Contact/PersonController.php:11
* @route '/contact/contact-person/create'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Contact\PersonController::create
* @see app/Http/Controllers/Contact/PersonController.php:11
* @route '/contact/contact-person/create'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\PersonController::create
* @see app/Http/Controllers/Contact/PersonController.php:11
* @route '/contact/contact-person/create'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Contact\PersonController::create
* @see app/Http/Controllers/Contact/PersonController.php:11
* @route '/contact/contact-person/create'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\PersonController::create
* @see app/Http/Controllers/Contact/PersonController.php:11
* @route '/contact/contact-person/create'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\PersonController::create
* @see app/Http/Controllers/Contact/PersonController.php:11
* @route '/contact/contact-person/create'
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
* @see \App\Http\Controllers\Contact\PersonController::store
* @see app/Http/Controllers/Contact/PersonController.php:16
* @route '/contact/contact-person'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/contact/contact-person',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Contact\PersonController::store
* @see app/Http/Controllers/Contact/PersonController.php:16
* @route '/contact/contact-person'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Contact\PersonController::store
* @see app/Http/Controllers/Contact/PersonController.php:16
* @route '/contact/contact-person'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Contact\PersonController::store
* @see app/Http/Controllers/Contact/PersonController.php:16
* @route '/contact/contact-person'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Contact\PersonController::store
* @see app/Http/Controllers/Contact/PersonController.php:16
* @route '/contact/contact-person'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Contact\PersonController::edit
* @see app/Http/Controllers/Contact/PersonController.php:21
* @route '/contact/contact-person/{contact_person}/edit'
*/
export const edit = (args: { contact_person: number | { id: number } } | [contact_person: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/contact/contact-person/{contact_person}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Contact\PersonController::edit
* @see app/Http/Controllers/Contact/PersonController.php:21
* @route '/contact/contact-person/{contact_person}/edit'
*/
edit.url = (args: { contact_person: number | { id: number } } | [contact_person: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { contact_person: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { contact_person: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            contact_person: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        contact_person: typeof args.contact_person === 'object'
        ? args.contact_person.id
        : args.contact_person,
    }

    return edit.definition.url
            .replace('{contact_person}', parsedArgs.contact_person.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Contact\PersonController::edit
* @see app/Http/Controllers/Contact/PersonController.php:21
* @route '/contact/contact-person/{contact_person}/edit'
*/
edit.get = (args: { contact_person: number | { id: number } } | [contact_person: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\PersonController::edit
* @see app/Http/Controllers/Contact/PersonController.php:21
* @route '/contact/contact-person/{contact_person}/edit'
*/
edit.head = (args: { contact_person: number | { id: number } } | [contact_person: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Contact\PersonController::edit
* @see app/Http/Controllers/Contact/PersonController.php:21
* @route '/contact/contact-person/{contact_person}/edit'
*/
const editForm = (args: { contact_person: number | { id: number } } | [contact_person: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\PersonController::edit
* @see app/Http/Controllers/Contact/PersonController.php:21
* @route '/contact/contact-person/{contact_person}/edit'
*/
editForm.get = (args: { contact_person: number | { id: number } } | [contact_person: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Contact\PersonController::edit
* @see app/Http/Controllers/Contact/PersonController.php:21
* @route '/contact/contact-person/{contact_person}/edit'
*/
editForm.head = (args: { contact_person: number | { id: number } } | [contact_person: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Contact\PersonController::update
* @see app/Http/Controllers/Contact/PersonController.php:26
* @route '/contact/contact-person/{contact_person}'
*/
export const update = (args: { contact_person: number | { id: number } } | [contact_person: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/contact/contact-person/{contact_person}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Contact\PersonController::update
* @see app/Http/Controllers/Contact/PersonController.php:26
* @route '/contact/contact-person/{contact_person}'
*/
update.url = (args: { contact_person: number | { id: number } } | [contact_person: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { contact_person: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { contact_person: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            contact_person: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        contact_person: typeof args.contact_person === 'object'
        ? args.contact_person.id
        : args.contact_person,
    }

    return update.definition.url
            .replace('{contact_person}', parsedArgs.contact_person.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Contact\PersonController::update
* @see app/Http/Controllers/Contact/PersonController.php:26
* @route '/contact/contact-person/{contact_person}'
*/
update.put = (args: { contact_person: number | { id: number } } | [contact_person: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Contact\PersonController::update
* @see app/Http/Controllers/Contact/PersonController.php:26
* @route '/contact/contact-person/{contact_person}'
*/
update.patch = (args: { contact_person: number | { id: number } } | [contact_person: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\Contact\PersonController::update
* @see app/Http/Controllers/Contact/PersonController.php:26
* @route '/contact/contact-person/{contact_person}'
*/
const updateForm = (args: { contact_person: number | { id: number } } | [contact_person: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Contact\PersonController::update
* @see app/Http/Controllers/Contact/PersonController.php:26
* @route '/contact/contact-person/{contact_person}'
*/
updateForm.put = (args: { contact_person: number | { id: number } } | [contact_person: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Contact\PersonController::update
* @see app/Http/Controllers/Contact/PersonController.php:26
* @route '/contact/contact-person/{contact_person}'
*/
updateForm.patch = (args: { contact_person: number | { id: number } } | [contact_person: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

const contactPerson = {
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
}

export default contactPerson