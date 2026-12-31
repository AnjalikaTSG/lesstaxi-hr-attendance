// Single source of truth, also sent to the frontend. Levels run from intern to senior.
const ladder = (role, head) => [`Intern ${role}`, `Trainee ${role}`, `Associate ${role}`, role, `Senior ${role}`, head];

export const DEPARTMENTS = Object.freeze({
  IT: [
    ...ladder('Software Engineer', 'Tech Lead'),
    ...ladder('QA Engineer', 'QA Lead'),
    ...ladder('Business Analyst', 'Lead Business Analyst'),
    'Associate Project Manager', 'Project Manager', 'Senior Project Manager',
    ...ladder('DevOps Engineer', 'DevOps Lead'),
  ],
  'Human Resources': ladder('HR Executive', 'HR Manager'),
  Finance: ladder('Accountant', 'Finance Manager'),
  Operations: ladder('Operations Executive', 'Operations Manager'),
  'Customer Support': ladder('Support Executive', 'Support Manager'),
  Marketing: ladder('Marketing Executive', 'Marketing Manager'),
});
