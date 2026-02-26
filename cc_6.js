// Step 1: Create JS file and link to HTML
// Step 2: Create Employee class with properties

class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }
    describe() {
        return `${this.name} works in the ${this.department} department.`;
    }
}

// Step 3: Creating a sublass called Manager that extends Employee using "Super()"

class Manager extends Employee {
    constructor(name, department, teamssize) {
        super(name, department);
        this.teamssize = teamssize;
    }
    describe() {
        return `${super.describe()} They manage a team of ${this.teamssize} people.`;
    }
}

// Step 4: Creating sample employees and managers

const emp1 = new Employee("Padme", "Engineering");
const emp2 = new Employee("Mace", "Security");
const emp3 = new Employee("Anakin", "Marketing");

const mgr1 = new Manager("JarJar", "Construction", 5);
const mgr2 = new Manager("GuiGon", "Sales", 3);
const mgr3 = new Manager("ObiWan", "HR", 4);

// Step 5: Creating "Company" class with employees and methods too add and list employees

class Company {
    constructor() {
        this.employees = [];
    }
    addEmployee(employee) {
        this.employees.push(employee);
    }
    listEmployees() {
        return this.employees.map(emp => emp.describe()).join("\n");
    }
}

// Step 6: Instantiating company object and adding employees and managers to it and listing them

const myCompany = new Company();
myCompany.addEmployee(emp1);
myCompany.addEmployee(emp2);
myCompany.addEmployee(emp3);
myCompany.addEmployee(mgr1);
myCompany.addEmployee(mgr2);
myCompany.addEmployee(mgr3);

console.log(myCompany.listEmployees());


