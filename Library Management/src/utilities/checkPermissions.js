export function checkPermissions(permission) {
    const localData = localStorage.getItem("permissions");
    const givenPermissions = JSON.parse(localData);

    if (givenPermissions.includes(permission)) {
        return true;
    }
    return false;
}