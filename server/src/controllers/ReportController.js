export class ReportController {
  constructor(reportService) {
    this.service = reportService;
  }

  monthly = async (_req, res) => {
    const { employeeId, month } = res.locals.query;
    res.json(await this.service.monthly(employeeId, month));
  };
}
