import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: null,
  reducers: {
    addUser: (state, action) => {
        // login returns `id`, profile returns `_id`; keep both
        const user = action.payload;
        if (!user) return user;
        const id = user._id || user.id;
        return { ...user, _id: id, id };
    },
    removeUser: () => null,
  },
});

export const { addUser, removeUser } = userSlice.actions;
export default userSlice.reducer;