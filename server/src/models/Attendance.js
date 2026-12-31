import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    workDate: { type: String, required: true }, // YYYY-MM-DD in Sri Lanka time
    checkIn: { type: Date, required: true },
    checkOut: { type: Date, default: null },
  },
  { timestamps: true },
);

attendanceSchema.index({ employee: 1, workDate: 1 });
// The database itself allows only one open session per employee
attendanceSchema.index({ employee: 1 }, { unique: true, partialFilterExpression: { checkOut: null } });

export const Attendance = mongoose.model('Attendance', attendanceSchema);
