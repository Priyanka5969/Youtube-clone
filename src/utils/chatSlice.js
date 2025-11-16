import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({
    name: "chat",
    initialState: {
        messages: []
    },
    reducers: {
        addMessages : (state, action) => {
            // state.messages.push(action.payload);
            state.messages.splice(19,1);
            //will go 1 then 2 then 3
            state.messages.unshift(action.payload);
        }
    }
})

export const {addMessages} = chatSlice.actions;
export default chatSlice.reducer;