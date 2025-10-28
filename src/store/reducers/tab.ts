import { createSlice, current } from "@reduxjs/toolkit";

export const tabSlice = createSlice({
    name: "tab",
    initialState: {
        isCollapse: false,
        tabList: [
            {
                path: '/',
                name: 'home',
                label: '首页'
            }
        ],
        currentMenu: {
            path: '/',
            name: '',
            label: ''
        }
    },
    reducers: {
        collapseMenu: (state) => {
            state.isCollapse = !state.isCollapse
        },
        selectMenuList: (state, { payload: val }) => {
            if (val.name !== 'home') {
                state.currentMenu = val
                const result = state.tabList.findIndex(item => item.name === val.name)
                if (result === -1) {
                    state.tabList.push(val)
                }
            } else {
                state.currentMenu = {
                    path: '/',
                    name: '',
                    label: ''
                }
            }
        },
        delMenuList: (state, { payload: val }) => {
            const index = state.tabList.findIndex(item => item.name === val.name)
            if (index) {
                state.tabList.splice(index, 1)
            }
        },
        setCurrentMenu: (state, { payload: val }) => {
            if (val.name === 'home') {
                state.currentMenu = {
                    path: '/',
                    name: '',
                    label: ''
                }
            } else {
                state.currentMenu = val
            }
        }
    },
});
// 每个 case reducer 函数会生成对应的 Action creators
export const { collapseMenu, selectMenuList, delMenuList,setCurrentMenu } = tabSlice.actions;

export default tabSlice.reducer;