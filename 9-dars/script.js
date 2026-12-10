// let a = +prompt("1 dan 100 gacha son kiriting", "");
// let b = Math.trunc(Math.random() * 100);
// if (a > b) {
//   console.log(a - b);
// } else {
//   console.log(a + b);
// }

// let a = +prompt("1 dan 10 gacha son kiriting", "");
// let b = a.toString(2);

// let count = 0;
// let zcount = 0;

// while (b >= 0) {
//   let digit = b % 10;
//   if (digit === 1) {
//     count += 1;
//   } else {
//     zcount += 1;
//   }

//   console.log(b, digit);

//   b = b / b - digit;
// }

// console.log(count);
// console.log(b);

function binaryCounter(number) {
  let binary = number.toString(2);

  let zeros = 0;
  let ones = 0;
  let i = 0;
  // for (let i = 0; i < binary.length; i++) {
  //   if (binary[i] === "0") {
  //     zeros++;
  //   } else if (binary[i] === "1") {
  //     ones++;
  //   }
  // }

  while (i < binary.length) {
    if (binary[i] === "0") {
      zeros++;
    } else if (binary[i] === "1") {
      ones++;
    }

    i++;
  }

  return {
    binary: binary,
    zeros: zeros,
    ones: ones,
  };
}

console.log(binaryCounter(55));
