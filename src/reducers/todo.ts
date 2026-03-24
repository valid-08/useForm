import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

let url = "https://673742aaaafa2ef2223333a5.mockapi.io/data";

export interface IData {
  name: string;
  age: string;
  email: string;
  status: boolean;
  id: string;
}

export interface CounterState {
  data: IData;
}
const initialState: CounterState = {
  data: [],
};

export let getData = createAsyncThunk("todo/getData", async () => {
  try {
    let { data } = await axios.get(url);
    return data;
  } catch (error) {
    console.error(error);
  }
});

export let addData = createAsyncThunk(
  "todo/addData",
  async (newUser, { dispatch }) => {
    try {
      await axios.post(url, newUser);
      dispatch(getData());
    } catch (error) {
      console.error(error);
    }
  },
);


export let editData = createAsyncThunk(
  "todo/editData",
  async (updateUser, { dispatch }) => {
    try {
      await axios.put(`${url}/${updateUser.id}`, updateUser);
      dispatch(getData());
    } catch (error) {
      console.error(error);
    }
  },
);


export let deleteData = createAsyncThunk("todo/deleteData", async (id, {dispatch})=> {
    try {
        await axios.delete(`${url}/${id}`)
        dispatch(getData())
    } catch (error) {
        console.error(error);
    }
})

export let todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getData.fulfilled, (state, action) => {
      state.data = action.payload;
    });
  },
});

export const {} = todoSlice.actions;

export default todoSlice.reducer;
