export default {
    isLoggedIn: state => !!state.token,
    roles: state => state.roles,
    exp: state => state.exp,
    id: state => state.id,
    refresh: state => state.refresh,
    username: state => state.username,
    load: state => state.load,
    farmSelected: state => state.farmSelected
}
