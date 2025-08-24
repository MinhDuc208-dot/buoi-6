let users = [
  { id: 1, name: "Nguyen Minh Duc" },
  { id: 2, name: "Nguyen Minh Duc" },
];
users.push({ id: 3, name: "Nguyen Minh Duc" });
users.find((user) => user.id === 1).name = "Nguyen Minh Duc";
users = users.filter((user) => user.id !== 2);
let person = { name: "Nguyen Minh Duc", age: 25, city: "Ha Noi" };
person.email = "nguyenminhduc@example.com";
delete person.age;
