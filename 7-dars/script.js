let user = {
  id1: {
    name: "Ulug'bek",
    age: 20,
    job: "Developer",
    sum: function sum() {
      return this.name;
    },
    size: {
      width: 70,
      height: 1.7,
    },
  },
  id2: {
    name: "Samandar",
    age: 20,
    job: "Developer",
    eye: "black",
    sum: function sum() {
      return this.name;
    },
  },
};

for (key in user) {
  let res = user[key];
  for (i in res) {
    if (typeof res[i] === "string") {
      console.log(`${i}: ${res[i]} `);
    }
  }
}
