import http from './axios'

export const getData = () => {
    return http.request({
        url: 'home/getData',
        method: 'GET'
    })
}

export const getUser = (params: any) => {
    return http.request({
        url: 'user/getUser',
        method: 'GET',
        params
    })
}

export const addUser = (data: any) => {
    return http.request({
        url: 'user/addUser',
        method: 'POST',
        data
    })
}

export const editUser = (data: any) => {
    return http.request({
        url: 'user/editUser',
        method: 'POST',
        data
    })
}

export const delUser = (data: any) => {
    return http.request({
        url: 'user/delUser',
        method: 'POST',
        data
    })
}

export const getMenu = (data: any) => {
    return http.request({
        url: 'permission/getMenu',
        method: 'POST',
        data
    })
}