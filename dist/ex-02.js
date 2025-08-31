var students = ["พศวีร์", "มาร์คคริส", "ขุนพล", "ชุติวัฒน์",
    "คิมจินวุค", "ชญานนท์", "ณัฐกิตติ์", "ภูธัชชัย",
    "เดชาวัต", "อชิรกรณ์", "จั๋งธีร์", "ภีมวสุ"
];
function listStudents(names) {
    for (var _i = 0, names_1 = names; _i < names_1.length; _i++) {
        var n = names_1[_i];
        console.log("Student:", n);
    }
}
listStudents(students);
console.log("Total Students:", students.length);
