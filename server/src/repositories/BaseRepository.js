// Common database operations, reused by every repository
export class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  create(data) { return this.model.create(data); }
  findById(id) { return this.model.findById(id); }
  findOne(filter) { return this.model.findOne(filter); }
  find(filter = {}, sort = { createdAt: -1 }) { return this.model.find(filter).sort(sort); }
  updateById(id, data) {
    return this.model.findByIdAndUpdate(id, data, { returnDocument: 'after', runValidators: true });
  }
}
