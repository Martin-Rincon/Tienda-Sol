export class Repository {
    constructor(model) {
        this.model = model
    }

    findBy(filters) {
        return this.model.find(filters)
    }

    findById(object_id) {
        return this.model.findById(object_id)
    }

    save(object) {
        return this.model.create(object)
    }
}