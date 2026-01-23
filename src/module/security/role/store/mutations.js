import * as types from './mutations-type.js';

export default {
    [types.SET_ROLE_LIST](state, data) {
        state.roleList = data;
    },
    [types.SET_AUTHORITY_LIST](state, data) {
        state.authorityList = data;
    },
    [types.SET_EDIT_OR_ADD](state, data) {
        state.editOrAdd = data;
        state.addButton = false;
    },
    [types.RESET](state) {
        state.roleList = [];
        state.editOrAdd = false;
        state.addButton = true;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.roleListAuthority = [];
    },
    [types.SET_ITEM_SELECTED](state, data) {
        state.itemSelected = data.data;
        const listEdit = [];
        state.authority.map((a) => {
            const edit = state.itemSelected.authorityList.filter((f) => f.domain === a);
            const [w, r] = state.authorityList.filter((f) => f.domain === a);
            w.selected = false;
            r.selected = false;
            edit.forEach((e) => {
                if (e.permission === 'Write') {
                    w.selected = true;
                } else if (e.permission === 'Read') {
                    r.selected = true;
                }
            });
            listEdit.push({text: a, write: w, read: r});
        });
        state.itemSelected.roleListAuthority = listEdit;
    },
    [types.ADD_ROLE_LIST](state, data) {
        state.roleList.push(data);
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.roleListAuthority = [];
        this.dispatch('general/hideLoading');
    },
    [types.EDIT_ROLE_ITEM](state, data) {
        state.editOrAdd = false;
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.roleListAuthority = [];
        this.dispatch('general/hideLoading');
    },
    [types.DELETE_ROLE_ITEM](state, data) {
        state.roleList = state.roleList.filter(o => o.id !== data);
        this.dispatch('general/hideLoading');
    },
    addOrEdit(state) {
        state.editOrAdd = !state.editOrAdd;
        state.addButton = true;

        const list = [];
        state.authority.map((a) => {
            const [w, r] = state.authorityList.filter((f) => f.domain === a);
            w.selected = false;
            r.selected = false;
            list.push({text: a, write: w, read: r});
        });
        state.itemSelected.roleListAuthority = list;
    },
    cancel(state, oldState) {
        state.editOrAdd = false;
        if (oldState.id) {
            const itemIndex = state.roleList.findIndex(o => o.id === oldState.id);
            const editedItem = {...state.roleList[itemIndex], ...oldState};
            state.roleList.splice(itemIndex, 1, editedItem);
        }
        state.itemSelected = {...state.defaultItem};
        state.itemSelected.roleListAuthority = [];
    }
}
