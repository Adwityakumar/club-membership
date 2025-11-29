
export function isAdmin(user) {
  return user?.role === "admin";
}

export function isClubAdmin(user, clubs) {
  if (user?.role !== "clubAdmin" || !Array.isArray(user.clubAdminOf) || !Array.isArray(clubs)) {
    return false;
  }
  const adminOf = user.clubAdminOf.map(String);
  return clubs.some(club => club?._id && adminOf.includes(String(club._id)));
}

export function hasRole(user, role) {
  return user?.role === role;
}

export function hasPermission(user, permission) {
  return Array.isArray(user?.permissions) && user.permissions.includes(permission);
}
