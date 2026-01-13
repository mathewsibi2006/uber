export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const isLoggedIn = () => {
  const user = getUser();
  return user && user.loggedIn;
};

export const isAdmin = () => {
  const user = getUser();
  return user && user.role === "admin";
};

export const logout = () => {
  localStorage.removeItem("user");
};
