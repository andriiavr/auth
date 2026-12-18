const selectIsLoggedIn = state => state.auth.isLoggedIn

const selectUserName = state => state.auth.user.name

const selectIsRefreshing = state => state.auth.isRefreshing

const selectError = state => state.auth.error

const authSelectors = {
    selectIsLoggedIn,
    selectUserName,
    selectIsRefreshing,
    selectError
}

export default authSelectors
