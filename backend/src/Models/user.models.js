import mongoose from "mongoose"

const userSchema = mongoose.Schema({
  username: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: false,
    min: 6,
    default: ""
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  phoneno: {
    type: Number,
    required: false,
    min: 10,
    default: null
  },
  googleId: {
    type: String,
    default: null
  },
  photoURL: {
    type: String,
    default: null
  },
  userDetails: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Userdetail'
  },
  plan: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Plan',
    default: null
  },
  contacts: [{
    type: String
  }],
  whatsappAccessToken: {
    type: String,
    default: ""
  },
  whatsappPhoneNumberId: {
    type: String,
    default: ""
  },
  whatsappBusinessAccountId: {
    type: String,
    default: ""
  }
}, { timestamps: true })
export const User = mongoose.model("User", userSchema)



