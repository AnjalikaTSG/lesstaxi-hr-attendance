export class EmployeeController {
  constructor(employeeService) {
    this.service = employeeService;
  }

  list = async (req, res) => {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    res.json({ employees: await this.service.list(search) });
  };

  get = async (req, res) => res.json({ employee: await this.service.get(req.params.id) });
  create = async (req, res) => res.status(201).json(await this.service.create(req.body));
  update = async (req, res) => res.json({ employee: await this.service.update(req.params.id, req.body) });
  deactivate = async (req, res) => res.json({ employee: await this.service.deactivate(req.params.id) });
}
