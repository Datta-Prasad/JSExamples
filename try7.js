// let today=new Date();
// console.log("Date:",today);

//let students=["Datta","Sasank","Revanth"];
// students.push("Joshit");
// console.log(students)
// students.unshift("Sk");
// console.log(students)
// students.splice(2,1,"Sai");
// console.log(students)
// students.pop("Datta")

// for(let student of students){
//     console.log(student);
// }

// console,console.log("While loop-Roll Numbers:");
// let rn=101;
// while(rn<=103)
// {
//     console.log("Roll No:",rn);
//     rn++;
// }

// console.log("Do..While loop-Hostel Floors:");
// let floor=1;
// do{
//     console.log("Hostel Floor:",floor);
//     floor++;
// }while(floor<=3);

// console.log("Round 4.7:", Math.round(4.7));    // 5
// console.log("Round 4.3:", Math.round(4.3));    // 4
// console.log("Ceil 4.1:", Math.ceil(4.1));      // 5
// console.log("Floor 4.9:", Math.floor(4.9));    // 4
// console.log("Truncate 4.9:", Math.trunc(4.9)); // 4
// console.log("Absolute of -25:", Math.abs(-25)); // 25
// console.log("2^3:", Math.pow(2, 3));           // 8
// console.log("Square root of 49:", Math.sqrt(49)); // 7

// let studentMap=new Map();
// studentMap.set("101",{name:"Sasank",dept:"CSE"});
// studentMap.set("102",{name:"Datta",dept:"ECE"});
// studentMap.set("103",{name:"Eswar",dept:"EEE"});
// console.log("Student 101:",studentMap.get("101"));
// console.log("Student 102:",studentMap.get("102"));
// console.log("Student 103:",studentMap.get("103"));

function calculate(op) {
  let n1 = Number(document.getElementById('num1').value);
  let n2 = Number(document.getElementById('num2').value);
  let res;

  if (isNaN(n1) || isNaN(n2)) {
    res = 'Please enter valid numbers';
  } else {
    if (op === '+') res = n1 + n2;
    else if (op === '-') res = n1 - n2;
    else if (op === '*') res = n1 * n2;
    else if (op === '/') {
      res = n2 !== 0 ? n1 / n2 : 'Cannot divide by zero';
    }
  }
  document.getElementById('result').textContent = res;
}