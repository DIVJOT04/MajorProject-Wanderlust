const mongoose = require("mongoose");
const passport = require("passport");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");
//passportLocalMongoose by default will give fields of username and password
//and will also provide with salting and hashing
//this is why in userSchema we have only kept field for email
//because the rest will be provided by passportLocalMongoose

const userSchema = new Schema({
  email: {
    type: String,
    required: true,
  },
});

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);
