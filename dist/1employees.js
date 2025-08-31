var employees = [
    { id: 1, name: "สมชาย", position: "Developer", salary: 400000 },
    { id: 2, name: "เก่ง", position: "Designer", salary: 350000 },
    { id: 3, name: "น้องโอ่ง", position: "Manager", salary: 500000 }
];
function findEmployeeByName(name) {
    return employees.find(function (emp) { return emp.name.toLowerCase() === name.toLowerCase(); });
}
console.log("=== ข้อมูลพนักงานทั้งหมด ===");
employees.forEach(function (emp) {
    console.log("ID: ".concat(emp.id, ", Name: ").concat(emp.name, ", Position: ").concat(emp.position, ", Salary: ").concat(emp.salary));
});
console.log("\n=== ค้นหาพนักงาน ===");
var result = findEmployeeByName("สมชาย");
if (result) {
    console.log("\u0E1E\u0E1A: ID=".concat(result.id, ", Name=").concat(result.name, ", Position=").concat(result.position, ", Salary=").concat(result.salary));
}
else {
    console.log("ไม่พบพนักงาน");
}
