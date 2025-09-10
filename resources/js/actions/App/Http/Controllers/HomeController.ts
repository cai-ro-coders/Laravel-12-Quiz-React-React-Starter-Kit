import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\HomeController::get_home_data
* @see app/Http/Controllers/HomeController.php:11
* @route '/quiz'
*/
export const get_home_data = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: get_home_data.url(options),
    method: 'get',
})

get_home_data.definition = {
    methods: ["get","head"],
    url: '/quiz',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\HomeController::get_home_data
* @see app/Http/Controllers/HomeController.php:11
* @route '/quiz'
*/
get_home_data.url = (options?: RouteQueryOptions) => {
    return get_home_data.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\HomeController::get_home_data
* @see app/Http/Controllers/HomeController.php:11
* @route '/quiz'
*/
get_home_data.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: get_home_data.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\HomeController::get_home_data
* @see app/Http/Controllers/HomeController.php:11
* @route '/quiz'
*/
get_home_data.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: get_home_data.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\HomeController::get_home_data
* @see app/Http/Controllers/HomeController.php:11
* @route '/quiz'
*/
const get_home_dataForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: get_home_data.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\HomeController::get_home_data
* @see app/Http/Controllers/HomeController.php:11
* @route '/quiz'
*/
get_home_dataForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: get_home_data.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\HomeController::get_home_data
* @see app/Http/Controllers/HomeController.php:11
* @route '/quiz'
*/
get_home_dataForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: get_home_data.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

get_home_data.form = get_home_dataForm

const HomeController = { get_home_data }

export default HomeController