import {createSlice} from "@reduxjs/toolkit"

export const roomsSlice = createSlice({
    initialState: { rooms: [] }, 
    name: "rooms", 
    reducers: {
        rooms: (state, action) => action.payload
    }
})

export const {rooms} = roomsSlice.actions
export default roomsSlice.reducer