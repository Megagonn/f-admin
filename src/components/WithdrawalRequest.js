import React, { useEffect } from "react";
import axios from "axios";

export const WithdrawalRequest = ({
  api,
  status,
  setIsLoading,
  setApiData,
  setErrorMessage,
  children,
}) => {
  useEffect(() => {
    const fetchProgram = async () => {
      try {
        setIsLoading(true);
        const response = await axios.post(api, { status: status });
        setApiData(response.data);
        setIsLoading(false);
      } catch (error) {
        setErrorMessage(error.message);
        setIsLoading(false);
      }
    };

    fetchProgram();
  }, [api, status, setIsLoading, setApiData, setErrorMessage]);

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

export default WithdrawalRequest;
