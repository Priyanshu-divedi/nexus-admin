// Sends "id" instead of "_id" and hides "__v", so the frontend can use item.id
const toJSONOptions = {
  virtuals: false,
  versionKey: false,
  transform: (doc, ret) => {
    ret.id = String(ret._id);
    delete ret._id;
    delete ret.password;
    return ret;
  },
};

module.exports = { toJSONOptions };
