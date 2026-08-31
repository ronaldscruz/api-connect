const userStore = require("../data/userStore");
const { validateUser, normalizeUser } = require("../utils/validateUser");

function parseId(value) {
  if (!/^\d+$/.test(value)) {
    return null;
  }

  const id = Number(value);
  return id > 0 ? id : null;
}

function sendInvalidId(res) {
  return res.status(400).json({
    error: {
      message: "O ID deve ser um número inteiro positivo.",
    },
  });
}

function sendNotFound(res) {
  return res.status(404).json({
    error: {
      message: "Usuário não encontrado.",
    },
  });
}

function listUsers(req, res) {
  const users = userStore.listUsers();

  return res.status(200).json({
    data: users,
    total: users.length,
  });
}

function getUserById(req, res) {
  const id = parseId(req.params.id);

  if (id === null) {
    return sendInvalidId(res);
  }

  const user = userStore.findUserById(id);

  if (!user) {
    return sendNotFound(res);
  }

  return res.status(200).json({ data: user });
}

function createUser(req, res) {
  const errors = validateUser(req.body);

  if (errors.length > 0) {
    return res.status(400).json({
      error: {
        message: "Dados inválidos.",
        details: errors,
      },
    });
  }

  const userData = normalizeUser(req.body);

  if (userStore.emailExists(userData.email)) {
    return res.status(409).json({
      error: {
        message: "Já existe um usuário cadastrado com este e-mail.",
      },
    });
  }

  const user = userStore.createUser(userData);

  return res.status(201).location(`/api/users/${user.id}`).json({ data: user });
}

function replaceUser(req, res) {
  return saveUserUpdate(req, res, false);
}

function patchUser(req, res) {
  return saveUserUpdate(req, res, true);
}

function saveUserUpdate(req, res, partial) {
  const id = parseId(req.params.id);

  if (id === null) {
    return sendInvalidId(res);
  }

  if (!userStore.findUserById(id)) {
    return sendNotFound(res);
  }

  const errors = validateUser(req.body, { partial });

  if (errors.length > 0) {
    return res.status(400).json({
      error: {
        message: "Dados inválidos.",
        details: errors,
      },
    });
  }

  const userData = normalizeUser(req.body);

  if (userData.email && userStore.emailExists(userData.email, id)) {
    return res.status(409).json({
      error: {
        message: "Já existe outro usuário cadastrado com este e-mail.",
      },
    });
  }

  const user = partial
    ? userStore.updateUser(id, userData)
    : userStore.replaceUser(id, userData);

  return res.status(200).json({ data: user });
}

function deleteUser(req, res) {
  const id = parseId(req.params.id);

  if (id === null) {
    return sendInvalidId(res);
  }

  if (!userStore.findUserById(id)) {
    return sendNotFound(res);
  }

  userStore.deleteUser(id);

  return res.status(200).json({
    message: "Usuário removido com sucesso.",
  });
}

module.exports = {
  listUsers,
  getUserById,
  createUser,
  replaceUser,
  patchUser,
  deleteUser,
};

