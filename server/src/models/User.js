import mongoose from 'mongoose';

export const ROLES = Object.freeze({ ADMIN: 'admin', EMPLOYEE: 'employee' });

const userSchema = new mongoose.Schema(
  {
    employeeId: { type: String, required: true, unique: true, trim: true },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    // sparse: the admin has no NIC, but two employees can never share one
    nic: { type: String, unique: true, sparse: true, uppercase: true, trim: true },
    department: { type: String, trim: true },
    designation: { type: String, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: Object.values(ROLES), default: ROLES.EMPLOYEE },
    isActive: { type: Boolean, default: true },
    mustChangePassword: { type: Boolean, default: true },
    // Increased on password change, so older tokens stop working
    tokenVersion: { type: Number, default: 0 },
  },
  { timestamps: true },
);

userSchema.set('toJSON', {
  transform: (_doc, ret) => {
    delete ret.passwordHash;
    delete ret.tokenVersion;
    delete ret.__v;
    return ret;
  },
});

export const User = mongoose.model('User', userSchema);
