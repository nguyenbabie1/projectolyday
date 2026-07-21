export const getRole = (user) =>
  user?.roleName || user?.role?.roleName || user?.role || null

export const isAdmin = (user) => getRole(user) === 'ADMIN'
export const isStaff = (user) => ['STAFF', 'ADMIN'].includes(getRole(user))