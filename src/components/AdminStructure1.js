import React, { useEffect } from "react";
import axios from "axios";

export const AdminStructure1 = ({
  api,
  setIsLoading,
  setApiData,
  setErrorMessage,
  requestBody = {},
  children,
}) => {
  useEffect(() => {
    const fetchProgram = async () => {
      try {
        setIsLoading(true);
        const response = await axios.post(api, requestBody);
        setApiData(response.data);
        setIsLoading(false);
      } catch (error) {
        setErrorMessage(error.message);
        setIsLoading(false);
      }
    };

    fetchProgram();
    // eslint-disable-next-line
  }, [api, setIsLoading, setApiData, setErrorMessage]);

  return <>{children}</>;
};

export function Loader() {
  return <p className="loader">Loading...</p>;
}

export function ErrorMessage({ message }) {
  return (
    <p className="error">
      <span>⛔️</span> {message}
    </p>
  );
}

export default AdminStructure1;
