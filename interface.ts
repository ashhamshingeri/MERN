interface IDUser {
  id: number;
  name: string;
  email: string;
  age?: number;
}

let user: IDUser = {
  id: 3,
  name: "Ashham Shingeri",
  email: "mohammedashhamshingeri@gmail.com",
  age: 20,
};

function createUser(user: IDUser): void {
  console.log(`User Created: ${user.name} (ID: ${user.id}, Email: ${user.email})`);
  if (user.age) {
    console.log(`Age: ${user.age}`);
  } else {
    console.log(`Age: Not provided`);
  }
}

createUser(user);
