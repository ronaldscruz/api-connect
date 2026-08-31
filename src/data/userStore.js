let users = [
  {
    id: 1,
    name: "Ana Silva",
    email: "ana.silva@email.com",
    age: 24,
  },
  {
    id: 2,
    name: "Bruno Souza",
    email: "bruno.souza@email.com",
    age: 31,
  },
];

let nextId = 3;

function listUsers() {
  return users;
}

function findUserById(id) {
  return users.find((user) => user.id === id);
}

function emailExists(email, ignoredId = null) {
  const normalizedEmail = email.toLowerCase();

  return users.some(
    (user) => user.id !== ignoredId && user.email.toLowerCase() === normalizedEmail,
  );
}

function createUser(userData) {
  const newUser = {
    id: nextId,
    ...userData,
  };

  nextId += 1;
  users.push(newUser);
  return newUser;
}

function replaceUser(id, userData) {
  const index = users.findIndex((user) => user.id === id);
  users[index] = { id, ...userData };
  return users[index];
}

function updateUser(id, userData) {
  const index = users.findIndex((user) => user.id === id);
  users[index] = { ...users[index], ...userData, id };
  return users[index];
}

function deleteUser(id) {
  users = users.filter((user) => user.id !== id);
}

module.exports = {
  listUsers,
  findUserById,
  emailExists,
  createUser,
  replaceUser,
  updateUser,
  deleteUser,
};

