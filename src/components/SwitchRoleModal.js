import React, { useState } from "react";
import axios from "axios";

const SwitchRoleModal = ({ adminDetails, onError }) => {
    const [showRoleModal, setShowRoleModal] = useState(false);
    const [selectedRole, setSelectedRole] = useState("Partner");
    const [isSubmittingRole, setIsSubmittingRole] = useState(false);

    const handleSwitchRole = async () => {
        if (!adminDetails?.id) {
            onError("User ID not found");
            return;
        }

        setIsSubmittingRole(true);
        try {
            const payload = {
                userId: adminDetails.id,
                role: selectedRole,
            };

            await axios.post(
                "https://9jadelivery.com/femaletechMobile/public/api/switchRole",
                payload
            );

            setShowRoleModal(false);
            onError(""); // Clear any existing errors
            alert(`Role switched to ${selectedRole} successfully!`);
            // Optionally refresh data or update adminDetails here
        } catch (error) {
            onError(error.response?.data?.message || "Failed to switch role");
        } finally {
            setIsSubmittingRole(false);
        }
    };

    return (
        <>
            {/* Switch Role Button */}
            <div
                style={{
                    padding: "1rem 2rem",
                    display: "flex",
                    justifyContent: "flex-end",
                    backgroundColor: "#ffffff",
                    borderBottom: "1px solid #e5e7eb",
                }}
            >
                <button
                    onClick={() => setShowRoleModal(true)}
                    style={{
                        backgroundColor: "#C30532",
                        color: "#ffffff",
                        padding: "0.6rem 1.5rem",
                        borderRadius: "4px",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "0.95rem",
                        fontWeight: "600",
                        transition: "opacity 0.2s",
                    }}
                    onMouseEnter={(e) => (e.target.style.opacity = "0.9")}
                    onMouseLeave={(e) => (e.target.style.opacity = "1")}
                >
                    Switch to {adminDetails?.role?.toLowerCase() === "partner" ? "Member" : "Partner"}
                </button>
            </div>

            {/* Role Switch Modal */}
            {showRoleModal && (
                <div
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: "rgba(0, 0, 0, 0.5)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 1000,
                    }}
                    onClick={() => setShowRoleModal(false)}
                >
                    <div
                        style={{
                            backgroundColor: "#ffffff",
                            borderRadius: "8px",
                            padding: "2rem",
                            maxWidth: "400px",
                            width: "90%",
                            boxShadow: "0 10px 40px rgba(0, 0, 0, 0.2)",
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2
                            style={{
                                marginTop: 0,
                                marginBottom: "1.5rem",
                                fontSize: "1.5rem",
                                fontWeight: "600",
                                color: "#1f2937",
                            }}
                        >
                            Switch Role
                        </h2>

                        <p
                            style={{
                                marginBottom: "1.5rem",
                                color: "#6b7280",
                                fontSize: "0.95rem",
                            }}
                        >
                            Select the role you want to switch to:
                        </p>

                        <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem", marginBottom: "2rem" }}>
                            {["Partner", "Member"].map((role) => (
                                <label
                                    key={role}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        padding: "0.8rem",
                                        borderRadius: "6px",
                                        border: selectedRole === role ? "2px solid #C30532" : "1px solid #e5e7eb",
                                        backgroundColor: selectedRole === role ? "#FDE8EC" : "#ffffff",
                                        cursor: "pointer",
                                        transition: "all 0.2s",
                                    }}
                                >
                                    <input
                                        type="radio"
                                        name="role"
                                        value={role}
                                        checked={selectedRole === role}
                                        onChange={(e) => setSelectedRole(e.target.value)}
                                        style={{
                                            marginRight: "0.8rem",
                                            cursor: "pointer",
                                            width: "18px",
                                            height: "18px",
                                        }}
                                    />
                                    <span
                                        style={{
                                            fontSize: "1rem",
                                            fontWeight: selectedRole === role ? "600" : "500",
                                            color: selectedRole === role ? "#C30532" : "#374151",
                                        }}
                                    >
                                        {role}
                                    </span>
                                </label>
                            ))}
                        </div>

                        <div style={{ display: "flex", gap: "0.8rem", justifyContent: "flex-end" }}>
                            <button
                                onClick={() => setShowRoleModal(false)}
                                disabled={isSubmittingRole}
                                style={{
                                    padding: "0.6rem 1.5rem",
                                    borderRadius: "4px",
                                    border: "2px solid #C30532",
                                    backgroundColor: "#ffffff",
                                    color: "#C30532",
                                    cursor: "pointer",
                                    fontSize: "0.9rem",
                                    fontWeight: "600",
                                    transition: "all 0.2s",
                                    opacity: isSubmittingRole ? 0.5 : 1,
                                }}
                                type="button"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSwitchRole}
                                disabled={isSubmittingRole}
                                style={{
                                    padding: "0.6rem 1.5rem",
                                    borderRadius: "4px",
                                    border: "none",
                                    backgroundColor: "#C30532",
                                    color: "#ffffff",
                                    cursor: "pointer",
                                    fontSize: "0.9rem",
                                    fontWeight: "600",
                                    transition: "all 0.2s",
                                    opacity: isSubmittingRole ? 0.7 : 1,
                                }}
                                type="button"
                            >
                                {isSubmittingRole ? "Switching..." : "Confirm"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default SwitchRoleModal;
