const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const userSchema = Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    pwd: {
        type: String,
        required: true
    },
    lvl: {
        type: String,
        default: 'customer' //custommer/seller/admin
    },
    approval: {
        type: Boolean
    }
}, {timestamps: true});

userSchema.methods.toJSON = function () {
    const obj = this._doc;
    delete obj.pwd;
    delete obj.__v;
    delete obj.updateAt;
    delete obj.createAt;

    return obj;
};

const User = mongoose.model('User', userSchema);
module.exports = User;