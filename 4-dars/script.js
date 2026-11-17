// let day = prompt("Type 1 to 7 !!!");

// switch (day) {
//   case "1":
//     alert("Dushanba");

//     break;
//   case "2":
//     alert("Seshanba");

//     break;
//   case "3":
//     alert("Chorshanba");

//     break;
//   case "4":
//     alert("Payshanba");

//     break;
//   case "5":
//     alert("Juma");

//     break;
//   case "6":
//     alert("Shanba");

//     break;
//   case "7":
//     alert("Yakshanba");

//     break;

//   default:
//     alert("Only 1 to 7 mf !!!");
//     break;
// }

// for (i = 0; i <= 20; i++) {
//   if (i % 2 == 0) continue;
//   alert(i);
// }

// let sum = 0;
// for (i = 1; i <= 10; i++) {
//   sum += i;
// }
// console.log(sum);

for (let i = 1; i <= 30; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
