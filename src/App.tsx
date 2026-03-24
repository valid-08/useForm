import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { addData, deleteData, editData, getData } from "./reducers/todo";

const App = () => {
  const { data } = useSelector((state) => state.todo);
  const dispatch = useDispatch();

  const [idx, setIdx] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    dispatch(getData());
  }, [dispatch]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const openModal = (user = null) => {
    if (user) {
      setValue("name", user.name);
      setValue("age", user.age);
      setValue("email", user.email);
      setIdx(user.id);
    } else {
      reset();
      setIdx(null);
    }
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    reset();
    setIdx(null);
  };

  const onSubmit = (value) => {
    if (idx == null) {
      dispatch(
        addData({ ...value, id: Date.now() }) 
      );
    } else {
      dispatch(
        editData({ ...value, id: idx }) 
      );
    }
    closeModal(); 
  };

  return (
    <div>
      <button onClick={() => openModal()}>Add New User</button>

      {modalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "8px",
              minWidth: "300px",
            }}
          >
            <form onSubmit={handleSubmit(onSubmit)}>
              <div>
                <input
                  type="text"
                  placeholder="Name"
                  {...register("name", { required: true, maxLength: 20 })}
                />
                {errors.name && <p>Name is required</p>}
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Age"
                  {...register("age", { required: true, maxLength: 3 })}
                />
                {errors.age && <p>Age is required</p>}
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Email"
                  {...register("email", { required: true, maxLength: 50 })}
                />
                {errors.email && <p>Email is required</p>}
              </div>

              <button type="submit">Save</button>
              <button type="button" onClick={closeModal}>
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}

      <div>


      {data.map((e) => (
        <div key={e.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <h3>{e.name}</h3>
          <p>Age: {e.age}</p>
          <p>Email: {e.email}</p>
          <button onClick={() => openModal(e)}>Edit</button>
          <button onClick={() => dispatch(deleteData(e.id))}>Delete</button>
        </div>
      ))}
      </div>
    </div>
  );
};

export default App;