import { useEffect, useState } from "react";

const useRegister = async (userDetails) => {
  return new Promise((resolve) => {
    resolve({
      name: userDetails.firstName,
      message: "Register Succesfully",
    });
  });
};

export default useRegister;
