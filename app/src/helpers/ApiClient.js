import superagent from 'superagent'

const methods = ['get', 'post', 'put', 'patch', 'del']

function formatUrl(path) {
    const adjustedPath = path[0] !== '/' ? '/' + path : path

    return '/api' + adjustedPath
}

export default class ApiClient {
    constructor(req) {
        methods.forEach((method) =>
            this[method] = (path, { params, data } = {}) => new Promise((resolve, reject) => {
                const request = superagent[method](formatUrl(path))

                if (params) {
                    request.query(params)
                }

                if (data) {
                    request.send(data)
                }

                request.set('Accept', 'application/json')
                request.end((err, { body } = {}) => err ? reject(body || err) : resolve(body))
            })
        )
    }

    empty() {}
}

export function upload(url, files = []) {
    new Promise((resolve, reject) => {
        const request = superagent.post(formatUrl(url))
        // request.set('Accept', 'application/json')
        request.withCredentials()

        for (const item of files) {
            console.log(item)
            request.attach(item.name, item.file)
        }
        request.end((err, { body } = {}) => err ? reject(body || err) : resolve(body))
    })
}