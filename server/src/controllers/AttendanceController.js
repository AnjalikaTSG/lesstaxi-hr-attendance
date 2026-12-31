// The employee ID always comes from the login token, never from the request
export class AttendanceController {
  constructor(attendanceService) {
    this.service = attendanceService;
  }

  overview = async (req, res) => res.json(await this.service.overview(req.user.id));
  checkIn = async (req, res) => res.status(201).json({ session: await this.service.checkIn(req.user.id) });
  checkOut = async (req, res) => res.json({ session: await this.service.checkOut(req.user.id) });
}
