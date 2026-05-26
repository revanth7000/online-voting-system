const CURRENT_USER_KEY = "ovs_current_user";
const REGISTERED_USERS_KEY = "ovs_registered_users";

export const readJson = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export const writeJson = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const getCurrentUser = () => readJson(CURRENT_USER_KEY, null);

export const setCurrentUser = (user) => {
  writeJson(CURRENT_USER_KEY, user);
};

export const clearCurrentUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const getRegisteredUsers = () => readJson(REGISTERED_USERS_KEY, []);

export const saveRegisteredUser = (user) => {
  const users = getRegisteredUsers();
  const nextUsers = [
    user,
    ...users.filter((item) => item.email !== user.email),
  ];
  writeJson(REGISTERED_USERS_KEY, nextUsers);
  return nextUsers;
};
