window.FUNDA_TRACK_DATA = window.FUNDA_TRACK_DATA || {};

window.FUNDA_TRACK_DATA.sql = {
  id: 'sql',
  name: 'SQL',
  short: 'SQL',
  route: '/SQL',
  fileExt: 'sql',
  seedSql: `
CREATE TABLE departments (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  budget INTEGER NOT NULL
);

CREATE TABLE employees (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  dept_id INTEGER,
  role TEXT NOT NULL,
  salary INTEGER NOT NULL,
  manager_id INTEGER,
  hired_year INTEGER NOT NULL
);

CREATE TABLE customers (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  tier TEXT NOT NULL
);

CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL,
  product TEXT NOT NULL,
  category TEXT NOT NULL,
  amount INTEGER NOT NULL,
  status TEXT NOT NULL,
  order_date TEXT NOT NULL
);

INSERT INTO departments VALUES
  (1, 'Engineering', 500000),
  (2, 'Product', 250000),
  (3, 'Analytics', 180000),
  (4, 'Legal', 120000);

INSERT INTO employees VALUES
  (1, 'Aarav', 1, 'Staff Engineer', 145000, NULL, 2020),
  (2, 'Maya', 1, 'Senior Engineer', 120000, 1, 2021),
  (3, 'Rohan', 1, 'Backend Engineer', 95000, 1, 2023),
  (4, 'Neha', 2, 'PM Lead', 115000, NULL, 2020),
  (5, 'Kabir', 2, 'Product Designer', 88000, 4, 2022),
  (6, 'Zara', 3, 'Data Analyst', 92000, NULL, 2021),
  (7, 'Dev', 3, 'Data Engineer', 110000, 6, 2022),
  (8, 'Isha', NULL, 'Contractor', 72000, 1, 2024);

INSERT INTO customers VALUES
  (1, 'Acme Corp', 'Mumbai', 'Enterprise'),
  (2, 'Pixel Labs', 'Bengaluru', 'Pro'),
  (3, 'Kite Retail', 'Delhi', 'Starter'),
  (4, 'Nova AI', 'Bengaluru', 'Enterprise');

INSERT INTO orders VALUES
  (101, 1, 'Cloud Plan', 'SaaS', 1200, 'paid', '2025-01-10'),
  (102, 1, 'Audit Addon', 'Security', 400, 'paid', '2025-01-14'),
  (103, 2, 'Cloud Plan', 'SaaS', 1200, 'paid', '2025-02-02'),
  (104, 2, 'Seat Pack', 'SaaS', 300, 'refunded', '2025-02-05'),
  (105, 4, 'GPU Cluster', 'Infra', 2500, 'paid', '2025-02-11'),
  (106, 4, 'Audit Addon', 'Security', 400, 'paid', '2025-02-18'),
  (107, 1, 'Seat Pack', 'SaaS', 300, 'pending', '2025-03-01');
`,
  scratchpadStarter: `-- Free SQL Scratchpad: runs SQLite directly in your browser!
-- Seeded tables: departments, employees, customers, orders
SELECT e.name, e.role, d.name AS department, e.salary
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.id
ORDER BY e.salary DESC;`,

  categories: [
    { id: 'sql_select', title: '1. SELECT, Filtering & Sorting', color: '#38BDF8' },
    { id: 'sql_joins', title: '2. JOINs & Relationships', color: '#9FD179' },
    { id: 'sql_agg', title: '3. GROUP BY & Aggregations', color: '#E2AA5B' },
    { id: 'sql_cte', title: '4. Subqueries & CTEs', color: '#C586C0' },
    { id: 'sql_window', title: '5. Window Functions & Ranking', color: '#E5888E' }
  ],

  questions: [
    // 1. SELECT, Filtering & Sorting
    {
      id: 'sq1', num: 1, categoryId: 'sql_select', title: 'High-Salary Engineers Sorted Descending', difficulty: 'Easy',
      prompt: 'Select `name` and `salary` from `employees` where `dept_id = 1` and `salary >= 100000`, ordered by `salary DESC`.',
      example: 'Returns Aarav (145000), Maya (120000)',
      keyIdea: 'Filter rows with `WHERE dept_id = 1 AND salary >= 100000`, then sort via `ORDER BY salary DESC`.',
      concepts: ['WHERE', 'AND filter', 'ORDER BY DESC'],
      starter: `-- Select name and salary of dept_id = 1 employees earning >= 100000
SELECT name, salary
FROM employees
WHERE dept_id = 1 AND salary >= 100000
ORDER BY salary DESC;`,
      expected: {
        ordered: true,
        columns: ['name', 'salary'],
        rows: [['Aarav', 145000], ['Maya', 120000]]
      },
      visual: {
        tables: ['employees'],
        highlightCols: { employees: ['name', 'dept_id', 'salary'] },
        pipeline: ['FROM employees', 'WHERE dept_id = 1 AND salary >= 100000', 'ORDER BY salary DESC'],
        caption: 'Scans 8 employee rows, keeps dept_id = 1 with salary >= 100k, and sorts highest first.'
      }
    },
    {
      id: 'sq2', num: 2, categoryId: 'sql_select', title: 'Find Contractors Without a Department (NULL)', difficulty: 'Easy',
      prompt: 'Return `id` and `name` of employees whose `dept_id` is NULL.',
      example: 'Returns (8, "Isha")',
      keyIdea: 'In SQL, `dept_id = NULL` is ALWAYS UNKNOWN! Always test nulls using `IS NULL` or `IS NOT NULL`.',
      concepts: ['IS NULL', 'Three-valued logic', 'NULL trap'],
      starter: `-- Remember: never compare with "= NULL" in SQL!
SELECT id, name
FROM employees
WHERE 1 = 0;`,
      expected: {
        ordered: false,
        columns: ['id', 'name'],
        rows: [[8, 'Isha']]
      },
      visual: {
        tables: ['employees'],
        highlightCols: { employees: ['id', 'name', 'dept_id'] },
        pipeline: ['FROM employees', 'WHERE dept_id IS NULL', 'SELECT id, name'],
        caption: 'Tests each row for missing dept_id using SQL three-valued NULL predicate (IS NULL).'
      }
    },
    {
      id: 'sq3', num: 3, categoryId: 'sql_select', title: 'Distinct Paid Order Categories', difficulty: 'Easy',
      prompt: 'Return unique `category` names from `orders` where `status = \'paid\'`, sorted alphabetically.',
      example: 'Infra, SaaS, Security',
      keyIdea: 'Combine `SELECT DISTINCT category` with `WHERE status = \'paid\'` and `ORDER BY category`.',
      concepts: ['DISTINCT', 'WHERE string', 'Sorting'],
      starter: `SELECT category
FROM orders
WHERE status = 'paid'
ORDER BY category;`,
      expected: {
        ordered: true,
        columns: ['category'],
        rows: [['Infra'], ['SaaS'], ['Security']]
      },
      visual: {
        tables: ['orders'],
        highlightCols: { orders: ['category', 'status'] },
        pipeline: ['FROM orders', "WHERE status = 'paid'", 'SELECT DISTINCT category', 'ORDER BY category'],
        caption: 'Filters out refunded/pending orders, deduplicates category names, and sorts A-Z.'
      }
    },
    {
      id: 'sq4', num: 4, categoryId: 'sql_select', title: 'Second Highest Salary via LIMIT + OFFSET', difficulty: 'Easy',
      prompt: 'Return the single row (`name`, `salary`) with the 2nd highest salary from `employees`.',
      example: 'Maya | 120000',
      keyIdea: 'Sort descending and take `LIMIT 1 OFFSET 1`.',
      concepts: ['LIMIT', 'OFFSET', 'Pagination'],
      starter: `SELECT name, salary
FROM employees
ORDER BY salary DESC;`,
      expected: {
        ordered: true,
        columns: ['name', 'salary'],
        rows: [['Maya', 120000]]
      },
      visual: {
        tables: ['employees'],
        highlightCols: { employees: ['name', 'salary'] },
        pipeline: ['FROM employees', 'ORDER BY salary DESC', 'OFFSET 1 -> LIMIT 1'],
        caption: 'Sorts salaries descending, skips rank #1 (Aarav), and picks rank #2 (Maya).'
      }
    },
    {
      id: 'sq5', num: 5, categoryId: 'sql_select', title: 'Pattern Matching Roles with LIKE', difficulty: 'Easy',
      prompt: 'Select `name` and `role` for every employee whose `role` ends with `Engineer`, ordered by `name`.',
      example: 'Aarav, Dev, Maya, Rohan',
      keyIdea: 'Use `WHERE role LIKE \'%Engineer\'` (% matches zero or more characters).',
      concepts: ['LIKE %', 'Pattern matching', 'ORDER BY'],
      starter: `SELECT name, role
FROM employees
WHERE role = 'Engineer'
ORDER BY name;`,
      expected: {
        ordered: true,
        columns: ['name', 'role'],
        rows: [
          ['Aarav', 'Staff Engineer'],
          ['Dev', 'Data Engineer'],
          ['Maya', 'Senior Engineer'],
          ['Rohan', 'Backend Engineer']
        ]
      },
      visual: {
        tables: ['employees'],
        highlightCols: { employees: ['name', 'role'] },
        pipeline: ['FROM employees', "WHERE role LIKE '%Engineer'", 'ORDER BY name'],
        caption: 'Wildcard % matches any role prefix ending in Engineer across all departments.'
      }
    },
    {
      id: 'sq6', num: 6, categoryId: 'sql_select', title: 'Bucket Salaries with CASE WHEN', difficulty: 'Easy',
      prompt: 'Select `name` and a computed column `band` (`\'Senior\'` if `salary >= 110000` else `\'Standard\'`), ordered by `id`.',
      example: 'Aarav -> Senior, Rohan -> Standard',
      keyIdea: 'Use `CASE WHEN salary >= 110000 THEN \'Senior\' ELSE \'Standard\' END AS band`.',
      concepts: ['CASE WHEN', 'Column alias', 'Conditional projection'],
      starter: `SELECT name, salary AS band
FROM employees
ORDER BY id;`,
      expected: {
        ordered: true,
        columns: ['name', 'band'],
        rows: [
          ['Aarav', 'Senior'], ['Maya', 'Senior'], ['Rohan', 'Standard'], ['Neha', 'Senior'],
          ['Kabir', 'Standard'], ['Zara', 'Standard'], ['Dev', 'Senior'], ['Isha', 'Standard']
        ]
      },
      visual: {
        tables: ['employees'],
        highlightCols: { employees: ['id', 'name', 'salary'] },
        pipeline: ['FROM employees', 'PROJECT CASE WHEN salary >= 110000', 'ORDER BY id'],
        caption: 'Evaluates conditional CASE threshold per employee row without changing row count.'
      }
    },

    // 2. JOINs & Relationships
    {
      id: 'sq7', num: 7, categoryId: 'sql_joins', title: 'INNER JOIN Employees & Departments', difficulty: 'Easy',
      prompt: 'Select `e.name` and `d.name AS department` for employees matched to a department, ordered by `e.id`.',
      example: 'Excludes Isha (dept_id IS NULL)',
      keyIdea: 'An `INNER JOIN departments d ON e.dept_id = d.id` drops rows where `dept_id` has no matching department.',
      concepts: ['INNER JOIN', 'Table aliases', 'Foreign key'],
      starter: `SELECT e.name, d.name AS department
FROM employees e
-- join departments here
ORDER BY e.id;`,
      expected: {
        ordered: true,
        columns: ['name', 'department'],
        rows: [
          ['Aarav', 'Engineering'], ['Maya', 'Engineering'], ['Rohan', 'Engineering'],
          ['Neha', 'Product'], ['Kabir', 'Product'], ['Zara', 'Analytics'], ['Dev', 'Analytics']
        ]
      },
      visual: {
        tables: ['employees', 'departments'],
        joinKey: 'employees.dept_id = departments.id',
        highlightCols: { employees: ['name', 'dept_id'], departments: ['id', 'name'] },
        pipeline: ['employees (8 rows)', 'INNER JOIN departments ON dept_id = id', '7 matched rows (Isha dropped)'],
        caption: 'Matches foreign key e.dept_id to d.id; NULL dept_id (Isha) and empty dept (Legal) drop.'
      }
    },
    {
      id: 'sq8', num: 8, categoryId: 'sql_joins', title: 'LEFT JOIN With COALESCE Fallback', difficulty: 'Easy',
      prompt: 'Return ALL 8 employees (`e.name`, `COALESCE(d.name, \'Unassigned\') AS department`), ordered by `e.id`.',
      example: 'Isha -> Unassigned',
      keyIdea: 'Use `LEFT JOIN departments d ON e.dept_id = d.id` so NULL `dept_id` stays, then wrap `d.name` in `COALESCE`.',
      concepts: ['LEFT JOIN', 'COALESCE', 'Preserving left rows'],
      starter: `SELECT e.name, d.name AS department
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.id
ORDER BY e.id;`,
      expected: {
        ordered: true,
        columns: ['name', 'department'],
        rows: [
          ['Aarav', 'Engineering'], ['Maya', 'Engineering'], ['Rohan', 'Engineering'],
          ['Neha', 'Product'], ['Kabir', 'Product'], ['Zara', 'Analytics'], ['Dev', 'Analytics'], ['Isha', 'Unassigned']
        ]
      },
      visual: {
        tables: ['employees', 'departments'],
        joinKey: 'employees.dept_id = departments.id (LEFT)',
        highlightCols: { employees: ['name', 'dept_id'], departments: ['id', 'name'] },
        pipeline: ['LEFT TABLE: employees (8 rows)', 'LEFT JOIN departments', 'COALESCE(d.name, Unassigned)'],
        caption: 'Preserves every employee on the left; unmatched rows receive Unassigned via COALESCE.'
      }
    },
    {
      id: 'sq9', num: 9, categoryId: 'sql_joins', title: 'Find Empty Departments (Anti-Join)', difficulty: 'Medium',
      prompt: 'Return `d.name` for departments that currently have ZERO employees, ordered by `d.id`.',
      example: 'Legal',
      keyIdea: '`LEFT JOIN employees e ON d.id = e.dept_id` then filter `WHERE e.id IS NULL`.',
      concepts: ['Anti-join', 'LEFT JOIN + IS NULL', 'Orphan detection'],
      starter: `SELECT d.name
FROM departments d
-- find departments with no matching employee rows
ORDER BY d.id;`,
      expected: {
        ordered: true,
        columns: ['name'],
        rows: [['Legal']]
      },
      visual: {
        tables: ['departments', 'employees'],
        joinKey: 'departments.id = employees.dept_id',
        highlightCols: { departments: ['id', 'name'], employees: ['id', 'dept_id'] },
        pipeline: ['departments LEFT JOIN employees', 'WHERE e.id IS NULL', 'Returns: Legal'],
        caption: 'Anti-join keeps left rows that find zero matching partners on the right.'
      }
    },
    {
      id: 'sq10', num: 10, categoryId: 'sql_joins', title: 'Self JOIN: Employee With Manager Name', difficulty: 'Medium',
      prompt: 'Return `e.name AS employee` and `m.name AS manager` for employees who HAVE a manager (`e.manager_id IS NOT NULL`), ordered by `e.id`.',
      example: 'Maya -> Aarav, Kabir -> Neha',
      keyIdea: 'Join `employees e INNER JOIN employees m ON e.manager_id = m.id`.',
      concepts: ['Self join', 'Hierarchical data', 'Dual aliases'],
      starter: `SELECT e.name AS employee, m.name AS manager
FROM employees e
-- self-join employees m
ORDER BY e.id;`,
      expected: {
        ordered: true,
        columns: ['employee', 'manager'],
        rows: [
          ['Maya', 'Aarav'], ['Rohan', 'Aarav'],
          ['Kabir', 'Neha'], ['Dev', 'Zara'], ['Isha', 'Aarav']
        ]
      },
      visual: {
        tables: ['employees'],
        joinKey: 'e.manager_id = m.id (Self Join)',
        highlightCols: { employees: ['id', 'name', 'manager_id'] },
        pipeline: ['employees (e) JOIN employees (m)', 'ON e.manager_id = m.id', '5 direct reports matched'],
        caption: 'Links the employees table to itself by matching child manager_id to parent id.'
      }
    },
    {
      id: 'sq11', num: 11, categoryId: 'sql_joins', title: 'Customers With Paid Orders Only', difficulty: 'Easy',
      prompt: 'Return `c.name`, `o.product`, `o.amount` for paid orders joined with `customers`, ordered by `o.id`.',
      example: 'Acme Corp | Cloud Plan | 1200',
      keyIdea: 'Join `orders o JOIN customers c ON o.customer_id = c.id WHERE o.status = \'paid\'`.',
      concepts: ['JOIN + WHERE', 'Relational keys', 'Order filtering'],
      starter: `SELECT c.name, o.product, o.amount
FROM orders o
JOIN customers c ON o.customer_id = c.id
ORDER BY o.id;`,
      expected: {
        ordered: true,
        columns: ['name', 'product', 'amount'],
        rows: [
          ['Acme Corp', 'Cloud Plan', 1200],
          ['Acme Corp', 'Audit Addon', 400],
          ['Pixel Labs', 'Cloud Plan', 1200],
          ['Nova AI', 'GPU Cluster', 2500],
          ['Nova AI', 'Audit Addon', 400]
        ]
      },
      visual: {
        tables: ['orders', 'customers'],
        joinKey: 'orders.customer_id = customers.id',
        highlightCols: { orders: ['id', 'customer_id', 'product', 'amount', 'status'], customers: ['id', 'name'] },
        pipeline: ['orders JOIN customers', "WHERE o.status = 'paid'", 'ORDER BY o.id'],
        caption: 'Joins paid invoices to customer profiles while omitting refunded and pending orders.'
      }
    },
    {
      id: 'sq12', num: 12, categoryId: 'sql_joins', title: 'Customers Without Any Orders', difficulty: 'Medium',
      prompt: 'Find `c.name` and `c.city` for customers who have placed zero orders.',
      example: 'Kite Retail | Delhi',
      keyIdea: 'Use `LEFT JOIN orders o ON c.id = o.customer_id` and filter `WHERE o.id IS NULL`.',
      concepts: ['LEFT JOIN', 'IS NULL filter', 'Churn query'],
      starter: `SELECT c.name, c.city
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
ORDER BY c.id;`,
      expected: {
        ordered: false,
        columns: ['name', 'city'],
        rows: [['Kite Retail', 'Delhi']]
      },
      visual: {
        tables: ['customers', 'orders'],
        joinKey: 'customers.id = orders.customer_id',
        highlightCols: { customers: ['id', 'name', 'city'], orders: ['id', 'customer_id'] },
        pipeline: ['customers LEFT JOIN orders', 'WHERE o.id IS NULL', 'Returns: Kite Retail'],
        caption: 'Identifies unmatched customers who never appear in orders.customer_id.'
      }
    },

    // 3. GROUP BY & Aggregations
    {
      id: 'sq13', num: 13, categoryId: 'sql_agg', title: 'Headcount & Average Salary Per Department', difficulty: 'Easy',
      prompt: 'For each department (`d.name AS department`), return `headcount` and rounded integer `avg_salary` (`ROUND(AVG(e.salary))`), ordered by `avg_salary DESC`.',
      example: 'Engineering | 3 | 120000',
      keyIdea: '`INNER JOIN departments` + `GROUP BY d.id, d.name` + `COUNT(*)` and `ROUND(AVG(e.salary))`.',
      concepts: ['GROUP BY', 'COUNT / AVG', 'ROUND'],
      starter: `SELECT d.name AS department, COUNT(*) AS headcount, ROUND(AVG(e.salary)) AS avg_salary
FROM employees e
JOIN departments d ON e.dept_id = d.id
-- group here
ORDER BY avg_salary DESC;`,
      expected: {
        ordered: true,
        columns: ['department', 'headcount', 'avg_salary'],
        rows: [
          ['Engineering', 3, 120000],
          ['Product', 2, 101500],
          ['Analytics', 2, 101000]
        ]
      },
      visual: {
        tables: ['employees', 'departments'],
        joinKey: 'employees.dept_id = departments.id',
        highlightCols: { employees: ['dept_id', 'salary'], departments: ['id', 'name'] },
        pipeline: ['JOIN departments', 'GROUP BY d.name (3 buckets)', 'COUNT(*) & ROUND(AVG(salary))'],
        caption: 'Collapses employee rows into one summary row per department.'
      }
    },
    {
      id: 'sq14', num: 14, categoryId: 'sql_agg', title: 'Filter Groups Using HAVING', difficulty: 'Medium',
      prompt: 'Return `d.name AS department` and `SUM(e.salary) AS payroll` only for departments whose total payroll exceeds `202500`, ordered by `payroll DESC`.',
      example: 'Engineering (360000), Product (203000)',
      keyIdea: '`WHERE` filters rows BEFORE grouping; `HAVING SUM(e.salary) > 202500` filters groups AFTER grouping!',
      concepts: ['HAVING vs WHERE', 'SUM()', 'GROUP BY'],
      starter: `SELECT d.name AS department, SUM(e.salary) AS payroll
FROM employees e
JOIN departments d ON e.dept_id = d.id
GROUP BY d.id, d.name
-- filter aggregate with HAVING
ORDER BY payroll DESC;`,
      expected: {
        ordered: true,
        columns: ['department', 'payroll'],
        rows: [['Engineering', 360000], ['Product', 203000]]
      },
      visual: {
        tables: ['employees', 'departments'],
        joinKey: 'employees.dept_id = departments.id',
        highlightCols: { employees: ['dept_id', 'salary'], departments: ['name'] },
        pipeline: ['GROUP BY department', 'SUM(salary) per group', 'HAVING SUM > 202500 (drops Analytics)'],
        caption: 'Evaluates HAVING after GROUP BY aggregation, eliminating Analytics (202k).'
      }
    },
    {
      id: 'sq15', num: 15, categoryId: 'sql_agg', title: 'Total Paid Revenue Per Customer', difficulty: 'Medium',
      prompt: 'For EVERY customer (`c.name`), return `total_spent` counting ONLY `paid` orders (0 if none), ordered by `total_spent DESC, c.id ASC`.',
      example: 'Nova AI: 2900, Acme Corp: 1600, Pixel Labs: 1200, Kite Retail: 0',
      keyIdea: 'Put `AND o.status = \'paid\'` inside the `LEFT JOIN ... ON` condition (not `WHERE`!), and wrap `SUM(o.amount)` in `COALESCE(..., 0)`.',
      concepts: ['LEFT JOIN filter placement', 'COALESCE(SUM, 0)', 'Revenue report'],
      starter: `SELECT c.name, COALESCE(SUM(o.amount), 0) AS total_spent
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
GROUP BY c.id, c.name
ORDER BY total_spent DESC, c.id ASC;`,
      expected: {
        ordered: true,
        columns: ['name', 'total_spent'],
        rows: [
          ['Nova AI', 2900],
          ['Acme Corp', 1600],
          ['Pixel Labs', 1200],
          ['Kite Retail', 0]
        ]
      },
      visual: {
        tables: ['customers', 'orders'],
        joinKey: 'c.id = o.customer_id AND o.status = paid',
        highlightCols: { customers: ['id', 'name'], orders: ['customer_id', 'amount', 'status'] },
        pipeline: ["LEFT JOIN ON paid status", 'GROUP BY customer', 'COALESCE(SUM(amount), 0)'],
        caption: 'Filtering status inside ON keeps zero-spend customers (Kite Retail -> 0) intact.'
      }
    },
    {
      id: 'sq16', num: 16, categoryId: 'sql_agg', title: 'Order Status Breakdown via Conditional COUNT', difficulty: 'Medium',
      prompt: 'Return one row with `paid_count`, `refunded_count`, and `pending_count` from `orders`.',
      example: '5 | 1 | 1',
      keyIdea: 'Use `SUM(CASE WHEN status = \'paid\' THEN 1 ELSE 0 END)` to pivot counts into columns.',
      concepts: ['Conditional aggregation', 'CASE inside SUM', 'Pivot metrics'],
      starter: `SELECT
  COUNT(*) AS paid_count,
  0 AS refunded_count,
  0 AS pending_count
FROM orders;`,
      expected: {
        ordered: true,
        columns: ['paid_count', 'refunded_count', 'pending_count'],
        rows: [[5, 1, 1]]
      },
      visual: {
        tables: ['orders'],
        highlightCols: { orders: ['id', 'status'] },
        pipeline: ['Scan all 7 orders', 'CASE WHEN status = ... THEN 1', 'Collapse into 1 summary row'],
        caption: 'Single-pass conditional SUM pivots status values into three side-by-side KPIs.'
      }
    },
    {
      id: 'sq17', num: 17, categoryId: 'sql_agg', title: 'Customers With Multiple Paid Orders', difficulty: 'Medium',
      prompt: 'Select `c.name` and `COUNT(o.id) AS paid_orders` for customers with at least 2 `paid` orders, ordered by `c.id`.',
      example: 'Acme Corp (2), Nova AI (2)',
      keyIdea: 'Filter `WHERE o.status = \'paid\'`, `GROUP BY c.id, c.name`, and check `HAVING COUNT(o.id) >= 2`.',
      concepts: ['Repeat buyers', 'HAVING COUNT', 'JOIN + GROUP BY'],
      starter: `SELECT c.name, COUNT(o.id) AS paid_orders
FROM customers c
JOIN orders o ON c.id = o.customer_id
WHERE o.status = 'paid'
GROUP BY c.id, c.name
ORDER BY c.id;`,
      expected: {
        ordered: true,
        columns: ['name', 'paid_orders'],
        rows: [['Acme Corp', 2], ['Nova AI', 2]]
      },
      visual: {
        tables: ['customers', 'orders'],
        joinKey: 'customers.id = orders.customer_id',
        highlightCols: { customers: ['name'], orders: ['customer_id', 'status'] },
        pipeline: ["WHERE status = 'paid'", 'GROUP BY customer', 'HAVING COUNT(o.id) >= 2'],
        caption: 'Groups paid orders per customer and keeps only repeat buyers (2+ orders).'
      }
    },
    {
      id: 'sq18', num: 18, categoryId: 'sql_agg', title: 'Department Salary Spread (MAX - MIN)', difficulty: 'Easy',
      prompt: 'For each department (`d.name`), compute `min_sal`, `max_sal`, and `spread` (`MAX - MIN`), ordered by `spread DESC`.',
      example: 'Engineering | 95000 | 145000 | 50000',
      keyIdea: 'Compute `MIN(e.salary)`, `MAX(e.salary)`, and `MAX(e.salary) - MIN(e.salary) AS spread` per group.',
      concepts: ['MIN / MAX', 'Derived expressions', 'GROUP BY'],
      starter: `SELECT d.name, MIN(e.salary) AS min_sal, MAX(e.salary) AS max_sal, 0 AS spread
FROM employees e
JOIN departments d ON e.dept_id = d.id
GROUP BY d.id, d.name
ORDER BY spread DESC;`,
      expected: {
        ordered: true,
        columns: ['name', 'min_sal', 'max_sal', 'spread'],
        rows: [
          ['Engineering', 95000, 145000, 50000],
          ['Product', 88000, 115000, 27000],
          ['Analytics', 92000, 110000, 18000]
        ]
      },
      visual: {
        tables: ['employees', 'departments'],
        joinKey: 'e.dept_id = d.id',
        highlightCols: { employees: ['dept_id', 'salary'], departments: ['name'] },
        pipeline: ['GROUP BY d.name', 'Compute MIN, MAX, MAX-MIN', 'ORDER BY spread DESC'],
        caption: 'Measures pay range width inside each department bucket.'
      }
    },

    // 4. Subqueries & CTEs
    {
      id: 'sq19', num: 19, categoryId: 'sql_cte', title: 'Employees Earning Above Company Average', difficulty: 'Medium',
      prompt: 'Select `name` and `salary` for employees earning strictly more than the average salary of all employees, ordered by `salary DESC`.',
      example: 'Company avg is 102125 -> Aarav, Maya, Neha, Dev',
      keyIdea: 'Compare `WHERE salary > (SELECT AVG(salary) FROM employees)`.',
      concepts: ['Scalar subquery', 'AVG()', 'Comparison'],
      starter: `SELECT name, salary
FROM employees
WHERE salary > 0
ORDER BY salary DESC;`,
      expected: {
        ordered: true,
        columns: ['name', 'salary'],
        rows: [
          ['Aarav', 145000],
          ['Maya', 120000],
          ['Neha', 115000],
          ['Dev', 110000]
        ]
      },
      visual: {
        tables: ['employees'],
        highlightCols: { employees: ['name', 'salary'] },
        pipeline: ['Subquery: AVG(salary) = 102,125', 'WHERE salary > 102,125', '4 above-average rows'],
        caption: 'Scalar subquery computes company mean once, then outer scan filters against it.'
      }
    },
    {
      id: 'sq20', num: 20, categoryId: 'sql_cte', title: 'Employees Above Their Own Department Average (CTE)', difficulty: 'Hard',
      prompt: 'Use a `WITH` CTE computing each `dept_id` average salary, then return `e.name` and `e.salary` strictly above their department average, ordered by `e.id`.',
      example: 'Aarav (145k > 120k), Neha (115k > 101.5k), Dev (110k > 101k)',
      keyIdea: 'Define `WITH dept_avg AS (SELECT dept_id, AVG(salary) AS avg_sal FROM employees WHERE dept_id IS NOT NULL GROUP BY dept_id)` and join it.',
      concepts: ['WITH CTE', 'Group join comparison', 'Readability'],
      starter: `WITH dept_avg AS (
  SELECT dept_id, AVG(salary) AS avg_sal
  FROM employees
  WHERE dept_id IS NOT NULL
  GROUP BY dept_id
)
SELECT e.name, e.salary
FROM employees e
JOIN dept_avg da ON e.dept_id = da.dept_id
-- add salary condition
ORDER BY e.id;`,
      expected: {
        ordered: true,
        columns: ['name', 'salary'],
        rows: [['Aarav', 145000], ['Neha', 115000], ['Dev', 110000]]
      },
      visual: {
        tables: ['employees'],
        joinKey: 'e.dept_id = dept_avg.dept_id',
        highlightCols: { employees: ['name', 'dept_id', 'salary'] },
        pipeline: ['CTE dept_avg (avg per dept)', 'JOIN employees ON dept_id', 'WHERE e.salary > da.avg_sal'],
        caption: 'Materializes per-department baselines first, then compares each worker against peers.'
      }
    },
    {
      id: 'sq21', num: 21, categoryId: 'sql_cte', title: 'Latest Paid Order Per Customer (EXISTS / CTE)', difficulty: 'Medium',
      prompt: 'For paid orders, return `customer_id`, `product`, `order_date` for each customer\'s latest paid `order_date`, ordered by `customer_id`.',
      example: '1: Audit Addon (2025-01-14), 2: Cloud Plan (2025-02-02), 4: Audit Addon (2025-02-18)',
      keyIdea: 'Either use a CTE with `MAX(order_date)` or `ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC)`.',
      concepts: ['Latest per group', 'CTE / Subquery', 'Date ordering'],
      starter: `WITH latest AS (
  SELECT customer_id, MAX(order_date) AS max_date
  FROM orders
  WHERE status = 'paid'
  GROUP BY customer_id
)
SELECT o.customer_id, o.product, o.order_date
FROM orders o
-- join latest here
ORDER BY o.customer_id;`,
      expected: {
        ordered: true,
        columns: ['customer_id', 'product', 'order_date'],
        rows: [
          [1, 'Audit Addon', '2025-01-14'],
          [2, 'Cloud Plan', '2025-02-02'],
          [4, 'Audit Addon', '2025-02-18']
        ]
      },
      visual: {
        tables: ['orders'],
        joinKey: 'o.customer_id = latest.customer_id AND order_date = max_date',
        highlightCols: { orders: ['customer_id', 'product', 'status', 'order_date'] },
        pipeline: ['CTE: MAX(order_date) per customer', 'JOIN back to orders', '1 latest paid row per customer'],
        caption: 'Finds each customer max paid date, then pulls full product details for that date.'
      }
    },
    {
      id: 'sq22', num: 22, categoryId: 'sql_cte', title: 'Enterprise Tier Orders Using IN vs EXISTS', difficulty: 'Easy',
      prompt: 'Return `o.id` and `o.product` for orders belonging to `Enterprise` tier customers using `EXISTS` or `IN`, ordered by `o.id`.',
      example: '101, 102, 105, 106, 107',
      keyIdea: 'Use `WHERE EXISTS (SELECT 1 FROM customers c WHERE c.id = o.customer_id AND c.tier = \'Enterprise\')`.',
      concepts: ['EXISTS', 'Correlated subquery', 'Semi-join'],
      starter: `SELECT o.id, o.product
FROM orders o
WHERE 1 = 1
ORDER BY o.id;`,
      expected: {
        ordered: true,
        columns: ['id', 'product'],
        rows: [
          [101, 'Cloud Plan'], [102, 'Audit Addon'],
          [105, 'GPU Cluster'], [106, 'Audit Addon'], [107, 'Seat Pack']
        ]
      },
      visual: {
        tables: ['orders', 'customers'],
        joinKey: 'EXISTS (c.id = o.customer_id)',
        highlightCols: { orders: ['id', 'customer_id', 'product'], customers: ['id', 'tier'] },
        pipeline: ['Scan orders', 'Semi-join EXISTS Enterprise customer', '5 matching order rows'],
        caption: 'EXISTS stops scanning customers as soon as the first Enterprise match is found.'
      }
    },

    // 5. Window Functions & Ranking
    {
      id: 'sq23', num: 23, categoryId: 'sql_window', title: 'Rank Salaries Within Each Department', difficulty: 'Medium',
      prompt: 'For employees with a `dept_id`, return `d.name AS department`, `e.name`, `e.salary`, and `RANK() OVER (PARTITION BY e.dept_id ORDER BY e.salary DESC) AS dept_rank`, ordered by `e.dept_id, dept_rank`.',
      example: 'Engineering: Aarav #1, Maya #2, Rohan #3',
      keyIdea: '`PARTITION BY e.dept_id` resets ranking per department without collapsing rows like `GROUP BY`.',
      concepts: ['RANK()', 'PARTITION BY', 'Window frame'],
      starter: `SELECT d.name AS department, e.name, e.salary,
  1 AS dept_rank
FROM employees e
JOIN departments d ON e.dept_id = d.id
ORDER BY e.dept_id, dept_rank;`,
      expected: {
        ordered: true,
        columns: ['department', 'name', 'salary', 'dept_rank'],
        rows: [
          ['Engineering', 'Aarav', 145000, 1], ['Engineering', 'Maya', 120000, 2], ['Engineering', 'Rohan', 95000, 3],
          ['Product', 'Neha', 115000, 1], ['Product', 'Kabir', 88000, 2],
          ['Analytics', 'Dev', 110000, 1], ['Analytics', 'Zara', 92000, 2]
        ]
      },
      visual: {
        tables: ['employees', 'departments'],
        joinKey: 'PARTITION BY dept_id',
        highlightCols: { employees: ['name', 'dept_id', 'salary'], departments: ['name'] },
        pipeline: ['3 Partitions (Eng / Prod / Analytics)', 'ORDER BY salary DESC per partition', 'Assign RANK() 1..k per row'],
        caption: 'Partitions rows by department while preserving every individual employee row.'
      }
    },
    {
      id: 'sq24', num: 24, categoryId: 'sql_window', title: 'Top Earner Per Department (Top-1 Per Group)', difficulty: 'Hard',
      prompt: 'Using a CTE with `ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC)`, return `name` and `salary` of ONLY the highest earner per department, ordered by `salary DESC`.',
      example: 'Aarav (145k), Neha (115k), Dev (110k)',
      keyIdea: 'Compute `rn` inside a CTE (since window functions cannot appear in `WHERE`), then filter `WHERE rn = 1`.',
      concepts: ['Top-N per group', 'ROW_NUMBER()', 'Window + CTE'],
      starter: `WITH ranked AS (
  SELECT name, salary,
    ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rn
  FROM employees
  WHERE dept_id IS NOT NULL
)
SELECT name, salary
FROM ranked
-- keep top 1 per partition
ORDER BY salary DESC;`,
      expected: {
        ordered: true,
        columns: ['name', 'salary'],
        rows: [['Aarav', 145000], ['Neha', 115000], ['Dev', 110000]]
      },
      visual: {
        tables: ['employees'],
        highlightCols: { employees: ['name', 'dept_id', 'salary'] },
        pipeline: ['PARTITION BY dept_id', 'Assign ROW_NUMBER() DESC', 'Filter rn = 1 -> 3 winners'],
        caption: 'Top-N per group pattern: ranks inside CTE first, then keeps rn = 1 in outer query.'
      }
    },
    {
      id: 'sq25', num: 25, categoryId: 'sql_window', title: 'Running Cumulative Paid Revenue', difficulty: 'Medium',
      prompt: 'For `paid` orders ordered by `id`, select `id`, `order_date`, `amount`, and `SUM(amount) OVER (ORDER BY id) AS running_total`.',
      example: '101: 1200 -> 102: 1600 -> 103: 2800 -> 105: 5300 -> 106: 5700',
      keyIdea: '`SUM(amount) OVER (ORDER BY id)` computes a prefix sum from the first row up to the current row.',
      concepts: ['Running sum', 'SUM() OVER', 'Cumulative KPI'],
      starter: `SELECT id, order_date, amount,
  amount AS running_total
FROM orders
WHERE status = 'paid'
ORDER BY id;`,
      expected: {
        ordered: true,
        columns: ['id', 'order_date', 'amount', 'running_total'],
        rows: [
          [101, '2025-01-10', 1200, 1200],
          [102, '2025-01-14', 400, 1600],
          [103, '2025-02-02', 1200, 2800],
          [105, '2025-02-11', 2500, 5300],
          [106, '2025-02-18', 400, 5700]
        ]
      },
      visual: {
        tables: ['orders'],
        highlightCols: { orders: ['id', 'order_date', 'amount', 'status'] },
        pipeline: ["WHERE status = 'paid'", 'Window: UNBOUNDED PRECEDING TO CURRENT ROW', 'Accumulate SUM(amount)'],
        caption: 'Sliding window frame grows row-by-row from order 101 (1,200) to 106 (5,700).'
      }
    },
    {
      id: 'sq26', num: 26, categoryId: 'sql_window', title: 'Salary Gap vs Next Highest Earner (LEAD)', difficulty: 'Hard',
      prompt: 'Order Engineering (`dept_id = 1`) employees by `salary DESC` and return `name`, `salary`, and `salary - LEAD(salary) OVER (ORDER BY salary DESC) AS gap_to_next`.',
      example: 'Aarav: 25000, Maya: 25000, Rohan: NULL',
      keyIdea: '`LEAD(salary) OVER (ORDER BY salary DESC)` fetches the next row salary without a self-join.',
      concepts: ['LEAD()', 'LAG / LEAD', 'Pay differential'],
      starter: `SELECT name, salary,
  NULL AS gap_to_next
FROM employees
WHERE dept_id = 1
ORDER BY salary DESC;`,
      expected: {
        ordered: true,
        columns: ['name', 'salary', 'gap_to_next'],
        rows: [['Aarav', 145000, 25000], ['Maya', 120000, 25000], ['Rohan', 95000, null]]
      },
      visual: {
        tables: ['employees'],
        highlightCols: { employees: ['name', 'dept_id', 'salary'] },
        pipeline: ['WHERE dept_id = 1', 'Peek next row via LEAD(salary)', 'Subtract current - next'],
        caption: 'Looks ahead 1 row inside the ordered Engineering window without self-joining.'
      }
    }
  ],

  cheatsheets: [
    {
      title: 'SQL Logical Execution Order',
      note: 'SQL is written SELECT-first, but executed FROM-first! That is why WHERE cannot read SELECT aliases.',
      code: `1. FROM / JOIN    (assemble row set)
2. WHERE          (filter individual rows)
3. GROUP BY       (bucket rows)
4. HAVING         (filter groups)
5. SELECT / WINDOW(compute projections)
6. ORDER BY / LIMIT`
    },
    {
      title: 'JOIN Types at a Glance',
      note: 'Watch where you place filters on the right table of a LEFT JOIN.',
      code: `INNER JOIN  -- matching rows in both tables only
LEFT JOIN   -- all left rows + matching right (or NULL)
Anti-Join   -- LEFT JOIN ... WHERE right.id IS NULL
Self-Join   -- employees e JOIN employees m ON e.manager_id = m.id`
    },
    {
      title: 'NULL Handling Essentials',
      note: 'NULL represents unknown; arithmetic or = with NULL yields NULL/UNKNOWN.',
      code: `WHERE col IS NULL              -- right way
WHERE col = NULL               -- WRONG (always false/unknown)
COALESCE(col, 'fallback')      -- first non-null argument`
    },
    {
      title: 'RANK vs DENSE_RANK vs ROW_NUMBER',
      note: 'For tied values [100, 100, 90]:',
      code: `ROW_NUMBER() -- 1, 2, 3  (unique, arbitrary tie order)
RANK()       -- 1, 1, 3  (leaves gap after tie)
DENSE_RANK() -- 1, 1, 2  (no gaps)`
    },
    {
      title: 'CTEs vs Subqueries',
      note: 'CTEs improve readability and let you filter window columns cleanly.',
      code: `WITH top_orders AS (
  SELECT customer_id, SUM(amount) AS total
  FROM orders WHERE status = 'paid'
  GROUP BY customer_id
)
SELECT * FROM top_orders WHERE total >= 1500;`
    },
    {
      title: 'Conditional Aggregation Pivot',
      note: 'Compute multiple filtered KPIs in one table scan.',
      code: `SELECT
  COUNT(*) AS total,
  SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS paid_rev,
  COUNT(CASE WHEN status = 'refunded' THEN 1 END) AS refunds
FROM orders;`
    }
  ],

  quizzes: [
    {
      id: 'sqz1', topic: 'Execution Order',
      question: 'Why does `SELECT salary * 2 AS dbl FROM employees WHERE dbl > 200000` fail in standard SQL?',
      code: `SELECT salary * 2 AS dbl\nFROM employees\nWHERE dbl > 200000;`,
      options: ['Syntax typo in AS', 'WHERE executes before SELECT so `dbl` does not exist yet', 'You must use HAVING instead of FROM', 'Aliases cannot be numbers'],
      answer: 1,
      explanation: 'Logical execution runs FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY. Use the raw expression in WHERE or wrap in a CTE.'
    },
    {
      id: 'sqz2', topic: 'NULL Logic',
      question: 'How many rows match `WHERE dept_id != 1` when one employee has `dept_id IS NULL`?',
      code: `-- 3 rows have dept_id=1, 4 rows have 2 or 3, 1 row is NULL\nSELECT * FROM employees WHERE dept_id != 1;`,
      options: ['5 rows (includes NULL)', '4 rows (NULL is excluded!)', '8 rows', 'Error'],
      answer: 1,
      explanation: 'Comparing `NULL != 1` evaluates to UNKNOWN (not TRUE), so SQL drops NULL rows unless you explicitly add `OR dept_id IS NULL`.'
    },
    {
      id: 'sqz3', topic: 'JOINs',
      question: 'What happens if you filter the right table of a `LEFT JOIN` inside `WHERE` instead of `ON`?',
      code: `SELECT c.name, o.id\nFROM customers c\nLEFT JOIN orders o ON c.id = o.customer_id\nWHERE o.status = 'paid';`,
      options: ['Unmatched customers stay with NULL', 'It silently turns the LEFT JOIN into an INNER JOIN!', 'It duplicates every row', 'Syntax error'],
      answer: 1,
      explanation: 'Unmatched customers have `o.status = NULL`. Filtering `WHERE o.status = \'paid\'` eliminates those NULL rows! Move right-table filters into `ON`.'
    },
    {
      id: 'sqz4', topic: 'Window Functions',
      question: 'Given salaries `[100, 100, 80]`, what do `RANK()` and `DENSE_RANK()` assign?',
      code: `RANK() OVER (ORDER BY salary DESC)\nDENSE_RANK() OVER (ORDER BY salary DESC)`,
      options: ['Both give 1, 1, 3', 'RANK gives 1, 1, 3; DENSE_RANK gives 1, 1, 2', 'RANK gives 1, 2, 3; DENSE_RANK gives 1, 1, 2', 'Both give 1, 2, 3'],
      answer: 1,
      explanation: 'RANK() skips rank 2 after a tie (1, 1, 3), while DENSE_RANK() produces consecutive ranks with no gaps (1, 1, 2).'
    },
    {
      id: 'sqz5', topic: 'Aggregations',
      question: 'What is the difference between `COUNT(*)` and `COUNT(dept_id)`?',
      code: `SELECT COUNT(*), COUNT(dept_id) FROM employees;`,
      options: ['No difference', 'COUNT(*) counts all rows; COUNT(dept_id) ignores NULLs', 'COUNT(dept_id) counts distinct values', 'COUNT(*) is slower and wrong'],
      answer: 1,
      explanation: '`COUNT(*)` counts every row (8 here), whereas `COUNT(column)` skips NULL values (7 here because Isha has `dept_id = NULL`).'
    },
    {
      id: 'sqz6', topic: 'Aggregations',
      question: 'When MUST you use `HAVING` instead of `WHERE`?',
      code: `SELECT dept_id, AVG(salary)\nFROM employees\nGROUP BY dept_id\nHAVING AVG(salary) > 100000;`,
      options: ['Always for performance', 'When filtering based on aggregate functions like COUNT, SUM, AVG', 'When joining two tables', 'When sorting descending'],
      answer: 1,
      explanation: 'WHERE filters individual rows before grouping; HAVING filters collapsed groups after GROUP BY and aggregates run.'
    },
    {
      id: 'sqz7', topic: 'Unions',
      question: 'Why is `UNION ALL` faster than `UNION`?',
      code: `SELECT name FROM a UNION ALL SELECT name FROM b;`,
      options: ['It skips indexing', 'UNION ALL keeps all rows without sorting/hashing to remove duplicates', 'UNION ignores NULLs', 'UNION ALL only runs on primary keys'],
      answer: 1,
      explanation: '`UNION` pays an extra sort/hash distinct step to deduplicate rows; `UNION ALL` appends results directly in O(n).'
    },
    {
      id: 'sqz8', topic: 'Indexing',
      question: 'Does an index on `(a, b)` speed up `WHERE b = 5` alone?',
      code: `CREATE INDEX idx_ab ON tbl(a, b);\nSELECT * FROM tbl WHERE b = 5;`,
      options: ['Yes, always equally fast', 'Usually NO: B-Tree composite indexes rely on the leftmost prefix `(a)` first', 'Only for VARCHAR columns', 'Never works for equality'],
      answer: 1,
      explanation: 'A composite B-Tree index `(a, b)` sorts primarily by `a`, then by `b` within each `a`, so filtering only on `b` skips the leading key.'
    },
    {
      id: 'sqz9', topic: 'Transactions',
      question: 'What does the `I` in ACID stand for?',
      code: `Atomicity · Consistency · I________ · Durability`,
      options: ['Indexing', 'Isolation', 'Integrity', 'Immutability'],
      answer: 1,
      explanation: 'Isolation guarantees concurrent transactions do not corrupt each other (configured via Read Committed, Repeatable Read, Serializable).'
    },
    {
      id: 'sqz10', topic: 'Window Functions',
      question: 'Why cannot you put `WHERE ROW_NUMBER() OVER (...) = 1` directly in the same query?',
      code: `SELECT * FROM employees WHERE ROW_NUMBER() OVER (...) = 1;`,
      options: ['ROW_NUMBER only works in PostgreSQL', 'Window functions evaluate AFTER WHERE, so wrap it in a CTE/subquery first', 'Use HAVING instead', 'ORDER BY is required in WHERE'],
      answer: 1,
      explanation: 'Window functions execute during projection (after WHERE and GROUP BY). Compute them in a CTE first, then filter in the outer WHERE.'
    },
    {
      id: 'sqz11', topic: 'JOINs',
      question: 'If Table A has 3 rows and Table B has 4 rows, how many rows does `CROSS JOIN` produce?',
      code: `SELECT * FROM table_a CROSS JOIN table_b;`,
      options: ['7 rows', '12 rows (Cartesian product)', '3 rows', '4 rows'],
      answer: 1,
      explanation: 'CROSS JOIN pairs every row of A with every row of B: 3 x 4 = 12 rows.'
    },
    {
      id: 'sqz12', topic: 'Subqueries',
      question: 'What is the trap with `WHERE id NOT IN (SELECT manager_id FROM employees)` if ANY `manager_id` is `NULL`?',
      code: `WHERE id NOT IN (1, 4, NULL)`,
      options: ['Ignores the NULL safely', 'Returns ZERO rows because `id != NULL` is UNKNOWN!', 'Deletes NULL rows', 'Raises an exception'],
      answer: 1,
      explanation: '`NOT IN (1, NULL)` expands to `id != 1 AND id != NULL`, which is ALWAYS UNKNOWN! Prefer `NOT EXISTS` or filter `IS NOT NULL`.'
    },
    {
      id: 'sqz13', topic: 'DML / DDL',
      question: 'What is the key difference between `DELETE FROM t` and `TRUNCATE TABLE t`?',
      code: `DELETE FROM orders; -- vs -- TRUNCATE TABLE orders;`,
      options: ['No difference', 'DELETE removes row-by-row (supports WHERE & triggers); TRUNCATE deallocates pages fast without WHERE', 'TRUNCATE drops the schema', 'DELETE cannot be rolled back'],
      answer: 1,
      explanation: 'DELETE supports WHERE clauses and per-row logging/triggers; TRUNCATE resets the table pages cleanly and quickly.'
    },
    {
      id: 'sqz14', topic: 'Aggregations',
      question: 'What does `COALESCE(a, b, c)` return?',
      code: `COALESCE(NULL, NULL, 'default', 'other')`,
      options: ['All non-null values', 'The first non-NULL expression in left-to-right order', 'True if all match', 'Always returns 0'],
      answer: 1,
      explanation: 'COALESCE evaluates arguments left-to-right and returns the first non-NULL value (`\'default\'` here).'
    },
    {
      id: 'sqz15', topic: 'Normalization',
      question: 'Which normal form eliminates transitive dependencies (`A -> B -> C` non-key attribute depending on another non-key attribute)?',
      code: `1NF · 2NF · 3NF`,
      options: ['1NF', '2NF', '3NF (Third Normal Form)', '0NF'],
      answer: 2,
      explanation: '3NF ensures non-key columns depend only on the key, the whole key, and nothing but the key (no transitive non-key dependencies).'
    }
  ]
};
