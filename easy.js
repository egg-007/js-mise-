import {employees} from './dataset.js';

function getFirstEmployeeFirstName(employees){
    return(employees[0].firstName)
}
// getFirstEmployeeFirstName(employees)

function getLastEmployeeLastName(employees){
    return(employees[employees.length -1].lastName)
}
// getLastEmployeeLastName(employees)
function getEmployeeDepartmentById(employees){
    return(employees[4].department)
}
// getEmployeeDepartmentById(employees)
function countEmployees(employees){
    return(employees.length)
}
// countEmployees(employees)

function hasInactiveEmployees(employees){
    for(let i = 0; i < employees.length; i++){
        if(employees[i].isActive == false)
            return true;
    }
}
// console.log(hasInactiveEmployees(employees))

function calculateAverageAge(employees){
    let total = 0
    for(let i = 0; i < employees.length - 1; i++){
        total += employees[i].age
    }
    return ((total / (employees.length - 1)).toFixed(1))
}
// console.log(calculateAverageAge(employees))

function getHighestPaidEmployee(employees){
    let total = employees[0].salary
    let j = 0;
    for(let i = 1; i < employees.length - 1; i++){
        if(total < employees[i].salary){
            j = i;
            total = employees[i].salary
        }
    }
    return (employees[j])
}
// console.log(getHighestPaidEmployee(employees))

function countEmployeesInDepartment(employees, str){
    let j = 0;
    for(let i = 0; i < employees.length - 1; i++){
        if(employees[i].department == str)
            j++;
    }
    return (j)
}
// console.log(countEmployeesInDepartment(employees, "Développement"))

function getUniqueDepartments(employees){
    let unique = [];
    let j = 1;
    unique[0] = employees[0].department 
let f = 0;
let i = 1;
    while( i < employees.length - 1){
            while( f < unique.length - 1){
                if(unique[f] === employees[i].department){
                    break
                }
                if(f == unique.length - 1){
                    console.log("ll")
                    unique[unique.length]= employees[i].department
                    j++;
                }
                f++
            }
            i++
        }
    
    return unique
}
console.log(getUniqueDepartments(employees))