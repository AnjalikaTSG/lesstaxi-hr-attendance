import { DEPARTMENTS } from '../config/departments.js';

export class EmployeeController {
  constructor(employeeService) {
    this.service = employeeService;
  }

  options = (_req, res) => res.json({ departments: DEPARTMENTS });

  list = async (req, res) => {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 0, 0), 50);
    res.json({ employees: await this.service.list(search, limit) });
  };

  get = async (req, res) => res.json({ employee: await this.service.get(req.params.id) });
  create = async (req, res) => res.status(201).json(await this.service.create(req.body));
  update = async (req, res) => res.json({ employee: await this.service.update(req.params.id, req.body) });
  deactivate = async (req, res) => res.json({ employee: await this.service.deactivate(req.params.id) });
}
