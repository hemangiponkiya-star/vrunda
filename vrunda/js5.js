
function salary(name = "Unknown", basic, deduction, ...bonus) {

    let totalBonus = bonus.reduce((sum,b) => sum+b,0);

    let finalSalary = basic + totalBonus - deduction;

    console.log(`
    Employee Name: ${name}
    Basic Salary: ₹${basic}
    Total Bonus: ₹${totalBonus}
    Deduction: ₹${deduction}
    Final Salary: ₹${finalSalary}
    `);
}

salary("Amit",20000,2000,1000,500,500);
