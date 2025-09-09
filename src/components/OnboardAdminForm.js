import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import FormSuccessfulMessage from "./FormSuccessfulMessage";

const OnboardAdminForm = ({
  setMenu2Active,
  itemToEdit,
  editMode,
  isLoading,
  setIsLoading,
  setApiData,
}) => {
  const adminEmail = localStorage.getItem("adminEmail");

  const [onboardAdminFormData, setOnboardAdminFormData] = useState({
    adminEmail: adminEmail || "",
    email: "",
    role: [],
    canOnboardAdmin: true,
    fullName: "",
  });

  const [assignAdminRoleData, setAssignAdminRoleData] = useState({
    email: adminEmail,
    canAddRole: true,
    platform: "Web",
    id: "",
    role: [],
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [inputError, setInputError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const roleOptions = [
    { value: "canAddRole", label: "Can Add Role" },
    { value: "canAddUser", label: "Can Add User" },
    { value: "canRemoveUser", label: "Can Remove User" },
    { value: "addSubscription", label: "Add Subscription" },
    { value: "canDisableClub", label: "Can Disable Club" },
    { value: "canGetFinance", label: "Can Get Finance" },
    { value: "canAllowAjo", label: "Can Allow Ajo" },
    {
      value: "canAllowUserIntoPartnership",
      label: "Can Allow User Into Partnership",
    },
    {
      value: "canAllowUserIntoMembership",
      label: "Can Allow User Into Membership",
    },
  ];

  useEffect(() => {
    if (editMode && itemToEdit) {
      let savedRoles;

      if (typeof itemToEdit.roles === "string") {
        savedRoles = JSON.parse(itemToEdit.roles.replace(/'/g, '"'));
      } else {
        savedRoles = itemToEdit.roles || [];
      }
      try {
        setOnboardAdminFormData({
          email: itemToEdit.email,
          role: savedRoles,
          fullName: itemToEdit.name,
        });
        setAssignAdminRoleData({
          email: adminEmail,
          canAddRole: true,
          platform: "Web",
          id: itemToEdit.id,
          role: savedRoles,
        });
      } catch (error) {
        console.error("Failed to process details:", error);
      }
    }
  }, [editMode, itemToEdit, adminEmail]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOnboardAdminFormData({
      ...onboardAdminFormData,
      [name]: value,
    });
  };

  const handleRoleSelect = (roleValue) => {
    setOnboardAdminFormData((prev) => {
      if (prev.role.includes(roleValue)) {
        return { ...prev, role: prev.role.filter((r) => r !== roleValue) };
      } else {
        return { ...prev, role: [...prev.role, roleValue] };
      }
    });
  };

  const handleRemoveRole = (roleValue) => {
    setOnboardAdminFormData((prev) => ({
      ...prev,
      role: prev.role.filter((r) => r !== roleValue),
    }));
  };

  const validateForm = (formData) => {
    const isAnyFieldEmpty = ["fullName", "email", "role"].some(
      (field) => !formData[field]
    );

    if (isAnyFieldEmpty || formData.role.length === 0) {
      setInputError(true);
      return false;
    }

    setInputError(false);
    return true;
  };

  const fetchAdmins = async () => {
    try {
      const response = await axios.get(
        "https://9jadelivery.com/femaletechMobile/public/api/adminLists"
      );
      setApiData(response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching admins:", error);
      return [];
    }
  };

  const addAdminData = async (adminData) => {
    try {
      setIsLoading(true);
      const response = await axios.post(
        "https://9jadelivery.com/femaletechMobile/public/api/adminOnboardAdmin",
        adminData
      );

      if (response.data && response.data.code === 200) {
        const targetEmail = onboardAdminFormData.email;

        // Re-fetch the updated admin list
        const updatedAdmins = await fetchAdmins();

        const newAdmin = updatedAdmins.find(
          (u) =>
            u.email.trim().toLowerCase() === targetEmail.trim().toLowerCase()
        );

        if (newAdmin) {
          await axios.patch(
            "https://9jadelivery.com/femaletechMobile/public/api/adminAssignRole",
            {
              email: adminEmail,
              canAddRole: true,
              platform: "Web",
              id: newAdmin.id,
              role: onboardAdminFormData.role,
            }
          );
        } else {
          console.error("Newly added admin not found in updated list");
        }
      }
    } catch (error) {
      console.error("Error posting program:", error.message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const editAdminData = async (adminData) => {
    try {
      setIsLoading(true);
      const response = await axios.patch(
        "https://9jadelivery.com/femaletechMobile/public/api/adminAssignRole",
        adminData
      );
      if (response.data && response.data.code === 200) {
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error posting program:", error.message);
      throw error;
    }
  };

  const postAdminData = async (payload) => {
    try {
      editMode ? await editAdminData(payload) : await addAdminData(payload);
      setFormSubmitted(true);
    } catch (err) {
      setErrorMessage(err.message);
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm(onboardAdminFormData)) return;

    let payload;

    if (editMode) {
      payload = {
        ...assignAdminRoleData,
        role: onboardAdminFormData.role,
      };
    } else {
      payload = {
        ...onboardAdminFormData,
      };
    }

    postAdminData(payload);
    // console.log("Form submitted with data:", payload);
  };

  const handleFormHomeBtn = () => {
    setMenu2Active(1);
  };

  return (
    <div className="resource-form event-form programme-form">
      {errorMessage ? (
        <ErrorMessage message={`Error submitting form : ${errorMessage}`} />
      ) : (
        <form onSubmit={isLoading ? (e) => e.preventDefault() : handleSubmit}>
          {!formSubmitted ? (
            <div>
              <label>
                Full Name:
                <input
                  type="text"
                  name="fullName"
                  value={onboardAdminFormData.fullName}
                  onChange={handleInputChange}
                  placeholder="Nill"
                  required
                />
              </label>
              <br />
              <label>
                Email Address:
                <input
                  type="email"
                  name="email"
                  value={onboardAdminFormData.email}
                  onChange={handleInputChange}
                  placeholder="Nill"
                  required
                />
              </label>
              <br />
              {/* Custom multi-select dropdown */}
              <div
                style={{ marginBottom: "16px", position: "relative" }}
                ref={dropdownRef}
              >
                <label
                  style={{
                    display: "block",
                    marginBottom: "6px",
                    marginTop: "0",
                  }}
                >
                  Select Role:
                </label>

                {/* Selected roles */}
                <div
                  style={{
                    border: "1px solid #ccc",
                    borderRadius: "6px",
                    padding: "6px",
                    minHeight: "40px",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "6px",
                    cursor: "pointer",
                    width: "40%",
                    backgroundColor: "#f2f2f2",
                  }}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  {onboardAdminFormData.role.length === 0 && (
                    <span style={{ color: "#888", marginTop: "3px" }}>
                      -- Select --
                    </span>
                  )}
                  {onboardAdminFormData.role.map((roleValue, idx) => {
                    const roleObj = roleOptions.find(
                      (r) => r.value === roleValue
                    );
                    return (
                      <span
                        key={idx}
                        style={{
                          background: "#e0e7ff",
                          padding: "4px 8px",
                          borderRadius: "12px",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        {roleObj ? roleObj.label : roleValue}
                        <span
                          style={{
                            cursor: "pointer",
                            fontWeight: "bold",
                            color: "#444",
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveRole(roleValue);
                          }}
                        >
                          ×
                        </span>
                      </span>
                    );
                  })}
                </div>

                {/* Dropdown options */}
                {dropdownOpen && (
                  <div
                    style={{
                      position: "absolute",
                      top: "100%",
                      left: 0,
                      right: 0,
                      border: "1px solid #ccc",
                      borderRadius: "6px",
                      background: "#fff",
                      zIndex: 1000,
                      marginTop: "4px",
                      width: "40%",
                    }}
                  >
                    {roleOptions.map((role, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: "8px",
                          cursor: "pointer",
                          background: onboardAdminFormData.role.includes(
                            role.value
                          )
                            ? "#e0e7ff"
                            : "#fff",
                        }}
                        onClick={() => handleRoleSelect(role.value)}
                      >
                        {role.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <br />
              <button
                type="submit"
                style={{ cursor: isLoading ? "not-allowed" : "pointer" }}
                className="continue btn2Style"
              >
                {editMode ? "Update Admin Details" : "Onboard Admin"}
              </button>
              {inputError && (
                <p className="input-error">⛔ Please fill in all details</p>
              )}
            </div>
          ) : (
            <FormSuccessfulMessage
              text={
                editMode
                  ? "Admin data updated successfully"
                  : "Admin onboarded successfully"
              }
              onclick={handleFormHomeBtn}
            />
          )}
        </form>
      )}
    </div>
  );
};

const ErrorMessage = ({ message }) => {
  return (
    <p className="error">
      <span>⛔️</span> {message}
    </p>
  );
};

export default OnboardAdminForm;
