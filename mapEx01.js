// Students with grade >= 7 are approved

const studentsGrades = [
  { name: "Rodolfo", grade: 7 },
  { name: "Maria", grade: 5 },
  { name: "João", grade: 8 },
  { name: "Bruno", grade: 9 },
  { name: "Carla", grade: 3 },
  { name: "Ana", grade: 2 },
  { name: "Julio", grade: 10 },
];

const studentsResults = studentsGrades.map((student) => {
  return {
    name: student.name,
    result: student.grade >= 7 ? "Approved" : "Disapproved",
  };
});

console.log(studentsResults);