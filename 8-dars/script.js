// 1-masala

let candidate = {
  name: "Ali",
  age: 22,
  experience: 2,
  javascriptScore: 85,
  englishLevel: "B2",
};

function checkCandidate(candidate) {
  let isEnglishValid =
    cand.englishLevel === "B1" ||
    cand.englishLevel === "B2" ||
    cand.englishLevel === "C1" ||
    cand.englishLevel === "C2";

  if (
    cand.age >= 18 &&
    cand.javascriptScore >= 70 &&
    cand.experience >= 1 &&
    isEnglishValid
  ) {
    return candidate.name + " ishga qabul qilindi!";
  } else {
    return candidate.name + " talablarga javob bermadi.";
  }
}

console.log(checkCandidate(candidate));

// 2-masala

const products = [
  { name: "Laptop", price: 1200, quantity: 2 },
  { name: "Mouse", price: 25, quantity: 3 },
  { name: "Keyboard", price: 75, quantity: 1 },
];

function calculateOrder(items) {
  let totalSum = 0;

  for (let i = 0; i < items.length; i++) {
    // Agar quantity 0 bo'lsa, o'tkazib yuboramiz
    if (items[i].quantity === 0) {
      continue;
    }

    let itemTotal = items[i].price * items[i].quantity;
    console.log(items[i].name + " umumiy narxi: $" + itemTotal);
    totalSum += itemTotal;
  }

  console.log("Chegirmasiz umumiy summa: $" + totalSum);

  let discount = 0;
  if (totalSum > 1000) {
    discount = totalSum * 0.1; // 10% chegirma
  } else if (totalSum > 500) {
    discount = totalSum * 0.05; // 5% chegirma
  }

  let finalSum = totalSum - discount;
  console.log("Chegirma: $" + discount);
  console.log("Yakuniy to'lov summasi: $" + finalSum);

  return finalSum;
}

calculateOrder(products);

// 3-masala

const customers = [
  { id: 1, name: "Ali", balance: 5000, isActive: true },
  { id: 2, name: "Vali", balance: 12000, isActive: true },
  { id: 3, name: "Hasan", balance: 3000, isActive: false },
];

// 1. ID orqali mijozni qidirish
function findCustomerById(list, id) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === id) {
      return list[i];
    }
  }
  return "Mijoz topilmadi";
}

// 2. Barcha faol mijozlarni chiqarish
function getActiveCustomers(list) {
  let activeList = [];
  let index = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i].isActive === true) {
      activeList[index] = list[i];
      index++;
    }
  }
  return activeList;
}

// 3. Mijozlar balansining umumiy summasini hisoblash
function getTotalBalance(list) {
  let sum = 0;
  for (let i = 0; i < list.length; i++) {
    sum += list[i].balance;
  }
  return sum;
}

// 4. Eng katta balansga ega mijozni aniqlash
function getRichestCustomer(list) {
  if (list.length === 0) return null;
  let richest = list[0];
  for (let i = 1; i < list.length; i++) {
    if (list[i].balance > richest.balance) {
      richest = list[i];
    }
  }
  return richest;
}

// 5. Yangi mijoz qo'shish (push metodisiz)
function addCustomer(list, newCustomer) {
  list[list.length] = newCustomer;
  return list;
}

// 6. Mijozning faollik holatini o'zgartirish
function toggleCustomerStatus(list, id) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === id) {
      list[i].isActive = !list[i].isActive;
      return list[i];
    }
  }
  return "Mijoz topilmadi";
}

// Sinov:
console.log("1. ID=2:", findCustomerById(customers, 2));
console.log("2. Faollar:", getActiveCustomers(customers));
console.log("3. Jami balans:", getTotalBalance(customers));
console.log("4. Eng katta balans:", getRichestCustomer(customers));
addCustomer(customers, { id: 4, name: "Olim", balance: 8500, isActive: true });
console.log("5. Yangi ro'yxat:", customers);
console.log("6. Status o'zgardi:", toggleCustomerStatus(customers, 3));
