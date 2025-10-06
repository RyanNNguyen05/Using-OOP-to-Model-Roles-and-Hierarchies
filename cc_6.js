class Employee {
   constructor(name, department) {
    this.name = name;
    this.department = department;
   }

   describe() {
    return `${this.name} works in ${this.department} `;
   }
}

class Manager extends Employee {
   constructor(name, dept, teamSize) {
      super(name, dept);
      this.teamSize = teamSize;
   }

   describe() {
      return `${this.name} manages a team of ${this.teamSize} in the ${this.department} department.`;
   }
}

const emp1 = new Employee("James", "Marketing");
const emp2 = new Employee("Sam", "Finance");

const mgr1 = new Manager("Chad", "Sales", 10);
const mgr2 = new Manager("Blake", "Accounting", 8);

class Company {
   constructor() {
      this.employees = [];
   }
   addEmployee(employee) {
      this.employees.push(employee);
   }
   listEmployees() {
      console.log("Company Employees:");
      this.employees.forEach((emp) => {
         console.log(emp.describe());
      });
   }
}

const myCompany = new Company();
myCompany.addEmployee(emp1);
myCompany.addEmployee(emp2);
myCompany.addEmployee(mgr1);
myCompany.addEmployee(mgr2);
myCompany.listEmployees();