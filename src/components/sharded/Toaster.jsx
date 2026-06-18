import React from "react";
import { ToastContainer } from "react-toastify";

const Toaster = () => {
  return (
    <>
      <ToastContainer theme="dark" autoClose={5000} />
    </>
  );
};

export default Toaster;
