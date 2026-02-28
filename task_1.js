// Base Teacher Class
class Teacher {
    constructor(name) {
        this.name = name;
    }
    getDetails() {
        return `Name: ${this.name}`;
    }
}

// Decorator Functions
function addSalary(teacher, amount) {
    teacher.salary = amount;
    const originalGetDetails = teacher.getDetails.bind(teacher);
    teacher.getDetails = function() {
        return `${originalGetDetails()}, Salary: $${this.salary}`;
    };
    return teacher;
}

function addNationality(teacher, nationality) {
    teacher.nationality = nationality;
    const originalGetDetails = teacher.getDetails.bind(teacher);
    teacher.getDetails = function() {
        return `${originalGetDetails()}, Nationality: ${this.nationality}`;
    };
    return teacher;
}

function addStreet(teacher, street) {
    teacher.street = street;
    const originalGetDetails = teacher.getDetails.bind(teacher);
    teacher.getDetails = function() {
        return `${originalGetDetails()}, Street: ${this.street}`;
    };
    return teacher;
}

// Usage
let myTeacher = new Teacher("Ahmed");
myTeacher = addSalary(myTeacher, 5000);
myTeacher = addNationality(myTeacher, "Egyptian");
myTeacher = addStreet(myTeacher, "Tahrir St.");

console.log(myTeacher.getDetails()); 
console.log("-----------------------------");
console.log("-----------------------------");
