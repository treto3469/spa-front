import {default as client} from './HttpService'

class AbstractCrudService {
    constructor(path, form = 'image', url_path = 'image') {
        this.form = form;
        this.client = client;
        this.base_path = path;
        this.url_path = url_path;
    }

    allPages({ascending, page, size, filter, orderBy}) {
        return client.client.get('/' + this.base_path + '?page=' + (page - 1) + '&size=' + size + '&search=' + filter +
            '&sort=' + this._sort(orderBy, ascending))
    }

    findOne(id) {
        return client.client.get(this.base_path + '/' + id)
    }

    save(object, nameAttributId = 'id') {
        return object[nameAttributId] ? client.client.put(this.base_path, object) : client.client.post(this.base_path, object)
    }

    listAll() {
        return client.client.get(this.base_path)
    }

    create(data) {
        return client.client.post(this.base_path, data)
            .then((res) => {
                return this._postAttachment(res, data);
            });
    }

    edit(data) {
        return client.client.put(this.base_path, data)
            .then((res) => {
                return this._postAttachment(res, data);
            });
    }

    _postAttachment(res, data) {
        if (data.file && (data.file instanceof File || data.file.length !== 0)) {
            const formData = new FormData();
            const id = res.data.id;
            data.file instanceof File ?
                formData.append(this.form, data.file) :
                data.file.forEach((f) => formData.append(this.form, f));
            return client.client.post(`${this.base_path}/upload/${this.url_path}/${id}`,
                formData, {headers: {'Content-Type': 'multipart/form-data'}});
        } else {
            return res;
        }
    }

    deleteAttachment(id) {
        return client.client.delete(`${this.base_path}/upload/${this.url_path}/${id}`)
    }

    delete(id) {
        return client.client.delete(this.base_path + '/' + id)
    }

    _sort(predicate, reverse) {
        if (!predicate) {
            predicate = 'id'
        }
        return [predicate + ',' + (reverse ? 'asc' : 'desc')]
    }
}

export default AbstractCrudService
