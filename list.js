// let students = [
//     { 
//         name: "Gowri",
//         grade: 85 
//     },
//     { 
//         name: "Arun", 
//         grade: 62 
//     },
//     { 

//         name: "Priya", 
//         grade: 45 
//     },
//     { 
//         name: "Rahul", 
//         grade: 30 
//     }
// ];

// students.forEach(function(student) {
//     let status;

//     if (student.grade >= 40) {
//         status = "Pass";
//     } else {
//         status = "Fail";
//     }

//     console.log("Name: " + student.name +" Grade: " + student.grade +" Status: " + status);
// });
// function showAll(){
//     students.forEach(student => {
//     let status = student.grade >= 40 ? "Pass" : "Fail";
//     let statusClass = student.grade >= 50 ? "pass" : "fail"; // optional styling

//     // Add row to table
    
//     document.getElementById("studentTable").innerHTML += `
//         <tr>
//             <td>${student.name}</td>
//             <td>${student.grade}</td>
//             <td class="${statusClass}">${status}</td>
//         </tr>`
//     ;
// });
// }
//  var passedStudents = students.filter(function(student) {
//     return student.grade > 50;
// });

// var tableBody = document.getElementById("passedTable");
// tableBody.innerHTML = "";

//     passedStudents.forEach(function(student) {
//     const status = student.grade >= 50 ? 'Pass' : 'Fail';
//     tableBody.innerHTML += `
//             <tr>
//                 <td>${student.name}</td>
//                 <td>${student.grade}</td>
//                 <td>${status}</td>
//             </tr>`
//         ;
//     }); 

//     function Passed(){
//       const table=document.getElementById("passedTable");
//       table.innerHTML="";

//     }



const student = [
  { name: "alice", grade: 22 },
  { name: "anandhu", grade: 99 },
  { name: "adwaith", grade: 100 },
  { name: "adithya", grade: 70 },
  { name: "edger", grade: 10 },
  { name: "spidey", grade: 30 },
  { name: "flash", grade: 45 },
  { name: "pikachu", grade: 100 },
  { name: "nick", grade: 60 },
  { name: "abhi sir", grade: 90 },
  { name: "parava", grade: 30 },
  { name: "blaze", grade: 45 },
  { name: "pops", grade: 65 }
];

function render(list) {
  const tableBody = document.getElementById("table-body");
  tableBody.innerHTML = "";

  list.forEach(function(a) {
    const status = a.grade > 50 ? "PASS" : "FAIL";

    tableBody.innerHTML += `
      <tr>
        <td>${a.name}</td>
        <td>${a.grade}</td>
        <td>${status}</td>
      </tr>`
    ;
  });
}

function showAll() {
  render(student);
}

function showPassed() {
  const passedStudents = student.filter(function(a) {
    return a.grade > 50;
  });
  render(passedStudents);
}


function showfailed() {
  const failedStudents = student.filter(function(a) {
    return a.grade <= 50;
  });
  render(failedStudents);
}

// default
showAll();


