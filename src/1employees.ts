interface Employee {
  id: number;
  name: string;
  position: string;
  salary: number;
}

const employees: Employee[] = [
  { id: 1, name: "สมชาย", position: "Developer", salary: 400000 },
  { id: 2, name: "เก่ง", position: "Designer", salary: 350000 },
  { id: 3, name: "น้องโอ่ง", position: "Manager", salary: 500000 }
];

function findEmployeeByName(name: string): Employee | undefined {
  return employees.find(emp => emp.name.toLowerCase() === name.toLowerCase());
}


console.log("=== ข้อมูลพนักงานทั้งหมด ===");
employees.forEach(emp => {
  console.log(`ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: ${emp.salary}`);
});

console.log("\n=== ค้นหาพนักงาน ===");
const result = findEmployeeByName("สมชาย");
if (result) {
  console.log(`พบ: ID=${result.id}, Name=${result.name}, Position=${result.position}, Salary=${result.salary}`);
} else {
  console.log("ไม่พบพนักงาน");
}