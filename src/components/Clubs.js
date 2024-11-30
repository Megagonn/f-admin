import React, { useState, useEffect } from "react";
import axios from "axios";
import { ErrorMessage, Loader } from "./AdminStructure1";
import ClubPlaceholder from "../assets/images/resource.png";

export const Clubs = ({
  allMentorInfo,
  setAllMentorInfo,
  apiData,
  isLoading,
  setIsLoading,
  errorMessage,
}) => {
  const [selectedClubId, setSelectedClubId] = useState(null);

  const handleClubRequests = async (api, email, clubId) => {
    try {
      setIsLoading(true);
      const response = await axios.post(api, {
        email: email,
        canAllowClub: true,
        clubId: clubId,
      });
      console.log(response.data);
      if (response.status === 200) {
        setIsLoading(false);
        setAllMentorInfo(false);
      } else {
        console.log("Failed to reject mentor: ", response.data);
      }
    } catch (error) {
      setIsLoading(false);
      console.log(error.message);
    }
  };

  return (
    <>
      {errorMessage && (
        <ErrorMessage
          message={`Error fetching program data: ${errorMessage}`}
        />
      )}
      {isLoading ? (
        <Loader />
      ) : (
        <ul className="mentorship-page resource-page">
          {apiData &&
            apiData.length > 0 &&
            apiData.map((item, index) => (
              <ClubRequest
                clubRequest={item}
                key={index}
                allMentorInfo={allMentorInfo}
                setAllMentorInfo={setAllMentorInfo}
                selectedClubId={selectedClubId}
                setSelectedClubId={setSelectedClubId}
                onClubRequests={handleClubRequests}
                isLoading={isLoading}
              />
            ))}
        </ul>
      )}
    </>
  );
};

const ClubRequest = ({
  clubRequest,
  allMentorInfo,
  setAllMentorInfo,
  selectedClubId,
  setSelectedClubId,
  onClubRequests,
  isLoading,
}) => {
  const handleLearnMoreClick = () => {
    setSelectedClubId(clubRequest.id);
    setAllMentorInfo(true);
  };

  return (
    <>
      <li
        style={{
          width: "35rem",
          height: "17rem",
          cursor: "pointer",
        }}
        onClick={handleLearnMoreClick}
      >
        <div style={{ width: "52%", position: "static", padding: "0" }}>
          <img
            src={
              clubRequest.picture.includes("images")
                ? clubRequest.picture
                : ClubPlaceholder
            }
            style={{
              width: "100%",
              height: "152px",
              objectFit: "cover",
              borderRadius: "5px",
            }}
            alt="Applicant Cover"
            className="mindfulness-cover"
          />
        </div>
        <div
          style={{
            width: "80%",
          }}
        >
          <h3
            style={{
              fontSize: "1.35rem",
              lineHeight: "1.3em",
              fontWeight: "600",
              marginBottom: "0.5rem",
            }}
          >
            {clubRequest.clubName}
          </h3>
          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: "1.25em",
              color: "#212529",
            }}
          >
            {clubRequest.clubDescription}
          </p>

          <div
            style={{
              marginTop: "1.5rem",
            }}
          >
            <h5
              style={{
                fontSize: "1rem",
                fontWeight: "600",
                marginBottom: "0.8rem",
                color: "#C3053C",
              }}
            >
              Admin
            </h5>
            <div
              style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}
            >
              <div style={{ width: "15%" }}>
                <img
                  src={
                    clubRequest.adminPicture.includes("images")
                      ? clubRequest.adminPicture
                      : ClubPlaceholder
                  }
                  style={{ borderRadius: "100px" }}
                  alt="Applicant Cover"
                  className="mindfulness-cover"
                />
              </div>
              <div>
                <h4
                  style={{
                    fontSize: "1.15rem",
                    lineHeight: "1.3em",
                    fontWeight: "600",
                  }}
                >
                  {clubRequest.adminName}
                </h4>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "#828282",
                    lineHeight: "1.25em",
                  }}
                >
                  {clubRequest.adminEmail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </li>

      {allMentorInfo && selectedClubId === clubRequest.id && (
        <ClubInformation
          clubRequest={clubRequest}
          setAllMentorInfo={setAllMentorInfo}
          onClubRequests={onClubRequests}
          isLoading={isLoading}
        />
      )}
    </>
  );
};

const ClubInformation = ({
  clubRequest,
  setAllMentorInfo,
  onClubRequests,
  isLoading,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        width: "36rem",
        height: "41.2rem",
        borderRadius: "12px",
        background: "#ffffff",
        padding: "0 2rem 1.8rem 2rem",
        overflow: "auto",
        fontSize: "1.3rem",
        left: "53rem",
        zIndex: "999",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1.4rem 2rem 1.2rem 0",
          borderBottom: "1px solid #D7D7D7",
        }}
      >
        <p
          style={{
            fontSize: "1.7rem",
            fontWeight: "600",
            color: "#212529",
          }}
        >
          Suspend Club
        </p>
        <ToggleSwitch clubRequest={clubRequest} />
      </div>
      <div
        style={{
          marginBottom: "2.2rem",
        }}
      >
        <div style={{ width: "25%", position: "static", padding: "0" }}>
          <img
            src={
              clubRequest.picture.includes("images")
                ? clubRequest.picture
                : ClubPlaceholder
            }
            style={{
              width: "100%",
              borderRadius: "5px",
              height: "80px",
              objectFit: "cover",
            }}
            alt="Applicant Cover"
            className="mindfulness-cover"
          />
        </div>
        <h3
          style={{
            fontSize: "1.35rem",
            lineHeight: "1.3em",
            fontWeight: "600",
            marginTop: "1.2rem",
          }}
        >
          {clubRequest.clubName}
        </h3>
      </div>
      <div>
        <h4
          style={{
            fontSize: "1.2rem",
            lineHeight: "1.3em",
            fontWeight: "600",
            marginBottom: "0.5rem",
          }}
        >
          About
        </h4>
        <p
          style={{
            fontSize: "1.1rem",
            lineHeight: "1.25em",
            color: "#212529",
          }}
        >
          {clubRequest.clubDescription}
        </p>
      </div>
      <div
        style={{
          marginTop: "1.8rem",
        }}
      >
        <h5
          style={{
            fontSize: "1rem",
            fontWeight: "600",
            marginBottom: "0.8rem",
            color: "#C3053C",
          }}
        >
          Admin
        </h5>
        <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
          <div style={{ width: "10%" }}>
            <img
              src={
                clubRequest.adminPicture.includes("images")
                  ? clubRequest.adminPicture
                  : ClubPlaceholder
              }
              style={{ borderRadius: "100px" }}
              alt="Applicant Cover"
              className="mindfulness-cover"
            />
          </div>
          <div>
            <h4
              style={{
                fontSize: "1.15rem",
                lineHeight: "1.3em",
                fontWeight: "600",
              }}
            >
              {clubRequest.adminName}
            </h4>
            <p
              style={{
                fontSize: "0.9rem",
                color: "#828282",
                lineHeight: "1.25em",
              }}
            >
              {clubRequest.adminEmail}
            </p>
          </div>
        </div>
      </div>
      <div
        style={{
          marginTop: "4rem",
        }}
      >
        <button
          style={{
            padding: "0.7rem 1rem",
            fontSize: "1.4rem",
            background: "#C30532",
            color: "#FFFFFF",
            width: "100%",
            textTransform: "none",
            fontSize: "1.3rem",
          }}
          onClick={() => setAllMentorInfo(false)}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

const ToggleSwitch = ({ clubRequest }) => {
  const [isOn, setIsOn] = useState(false);
  const [toggleIsLoading, setToggleIsLoading] = useState(false);

  useEffect(() => {
    if (clubRequest.suspended === 0 || clubRequest.suspended === "0") {
      setIsOn(false);
    } else if (clubRequest.suspended === 1 || clubRequest.suspended === "1") {
      setIsOn(true);
    }
  }, [clubRequest.suspended]);

  const handleToggle = async (userId) => {
    if (!isOn) {
      try {
        setToggleIsLoading(true);
        const response = await axios.post(
          "https://9jadelivery.com/femaletechMobile/public/api/suspendclubRequest",
          { userId }
        );

        if (response.data && response.data.code === 200) {
          setIsOn(true);
          setToggleIsLoading(false);
        } else {
          console.log("Failed to suspend clubRequest: ", response.data);
          setToggleIsLoading(false);
        }
      } catch (error) {
        console.log(error.message);
        setToggleIsLoading(false);
      }
    } else {
      try {
        const response = await axios.post(
          "https://9jadelivery.com/femaletechMobile/public/api/liftSuspensionOnclubRequest",
          { userId }
        );

        if (response.data && response.data.code === 200) {
          setIsOn(false);
        } else {
          console.log("Failed to suspend clubRequest: ", response.data);
        }
      } catch (error) {
        console.log(error.message);
      }
    }
  };

  return (
    <div
      className="toggle-switch"
      onClick={() => !toggleIsLoading && handleToggle(clubRequest.userId)}
      style={{ cursor: toggleIsLoading ? "not-allowed" : "pointer" }}
    >
      <div className={`slider ${isOn ? "suspend-clubRequest" : ""}`}></div>
    </div>
  );
};

export default Clubs;
