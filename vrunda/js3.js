
let students = [
    {id:1, name:"Amit", marks:80},
    {id:2, name:"Raj", marks:30},
    {id:3, name:"Neha", marks:75},
    {id:4, name:"Riya", marks:90},
    {id:5, name:"Kiran", marks:25},
    {id:6, name:"Jay", marks:60}
];

let search = students.find(s => s.id == 3);
console.log("Search:", search);

let above70 = students.filter(s => s.marks > 70);
console.log("Above 70:", above70);

let failed = students.some(s => s.marks < 35);
console.log("Any Failed:", failed);

let passed = students.every(s => s.marks >= 35);
console.log("All Passed:", passed);

students.sort((a,b) => b.marks-a.marks);
console.log("Ranking:", students);
