import { createSlice } from '@reduxjs/toolkit'


const initialState = {
    users: []
};

const userSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        getUser: (state, action) => {

            state.users = action.payload.map(user => {
                return {
                    id: user._id,
                    name: user.name,
                    age: user.age,
                    email: user.email
                }
            })

        },

        addUser: (state, action) => {
            state.users.push(action.payload)

        },

        updateUser: (state, action) => {

            const index = state.users.findIndex(x => x.id == action.payload.id)
            state.users[index] = {
                id: action.payload.id,
                name: action.payload.name,
                email: action.payload.email,
                age: action.payload.age
            }


        },

        deleteUser: (state, action) => {

            const id=action.payload.id;
            state.users = state.users.filter(
                (u) => u.id !== id
            );
        }
    },
})

export const { getUser, addUser, updateUser,deleteUser } = userSlice.actions;
export default userSlice.reducer;
