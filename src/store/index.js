import { action, createStore } from "easy-peasy";


const store = createStore({
    platform:{}
}, {
    disableImmer: true
});

export default store;