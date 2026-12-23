
let student = [
    {name:"Amit", marks:80},
    {name:"Raj", marks:35},
    {name:"Neha", marks:75},
    {name:"Kiran", marks:25},
    {name:"Riya", marks:90}
];

let result = student.map(s => ({
    ...s,
    status: s.marks >= 35 ? "Pass" : "Fail"
}));

let passed1 = result.filter(s => s.status == "Pass");

let avg = student.reduce((sum,s) => sum+s.marks,0) / student.length;

result.forEach(s => {
    console.log(`${s.name} - ${s.marks} - ${s.status}`);
});

console.log("Passed1 Student:", passed1);
console.log("Average Marks:", avg);
