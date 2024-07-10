import React, { useState, useEffect } from "react";
import axios from "axios";
import { ErrorMessage, Loader } from "./AdminStructure1";
import MentorPlaceholder from "../assets/images/resource.png";

export const AllMentors = ({
  allMentorInfo,
  setAllMentorInfo,
  apiData,
  isLoading,
  errorMessage,
}) => {

  const [selectedMentorId, setSelectedMentorId] = useState(null);

  const handleRemoveMentor = async (userId) => {
    try {
      const response = await axios.post(
        "https://9jadelivery.com/femaletechMobile/public/api/rejectMentor",
        { userId }
      );
      if (response.data && response.data.success) {
        setAllMentorInfo(false);
      } else {
        console.log("Failed to admit mentor: ", response.data);
      }
    } catch (error) {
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
              <Mentor
                mentor={item}
                key={index}
                allMentorInfo={allMentorInfo}
                setAllMentorInfo={setAllMentorInfo}
                selectedMentorId={selectedMentorId}
                setSelectedMentorId={setSelectedMentorId}
                onRemoveMentor={handleRemoveMentor}
              />
            ))}
        </ul>
      )}
    </>
  );
};

const Mentor = ({
  mentor,
  allMentorInfo,
  setAllMentorInfo,
  selectedMentorId,
  setSelectedMentorId,
  onRemoveMentor,
}) => {
  const handleLearnMoreClick = () => {
    setSelectedMentorId(mentor.id);
    setAllMentorInfo(true);
  };

  return (
    <>
      {mentor.permission ? (
        <li>
          <div style={{ width: "30%", position: "static", padding: "0" }}>
            <img
              src={
                mentor.picture.includes("images")
                  ? mentor.picture
                  : MentorPlaceholder
              }
              style={{ width: "100%" }}
              alt="Podcast Cover"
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
                fontSize: "1.4rem",
                lineHeight: "1.3em",
                fontWeight: "700",
                marginBottom: "0.5rem",
              }}
            >
              {mentor.fullName}
            </h3>
            <p>
              {`Profession: `}
              <span
                style={{
                  fontWeight: "700",
                  color: "#000000",
                }}
              >
                {mentor.jobRole}
              </span>
            </p>
            <p>
              {`Experience: `}
              <span
                style={{
                  fontWeight: "700",
                  color: "#000000",
                }}
              >
                {mentor.levelOfExperience}
              </span>
            </p>
            <p>
              {`Current role: `}
              <span
                style={{
                  fontWeight: "700",
                  color: "#000000",
                }}
              >
                {mentor.jobRole}
              </span>
            </p>

            <button
              style={{
                background: "none",
                color: "#c30532",
                fontWeight: "700",
                textTransform: "capitalize",
                fontSize: "1.1rem",
                letterSpacing: "0",
                marginTop: "0.3rem",
                display: "flex",
                alignItems: "center",
              }}
              onClick={handleLearnMoreClick}
            >
              <span>Learn More</span>
              <span
                style={{
                  marginLeft: "0.3rem",
                  marginTop: "0.3rem",
                }}
              >
                &gt;
              </span>
            </button>
          </div>
        </li>
      ) : (
        ""
      )}
      {allMentorInfo && selectedMentorId === mentor.id && (
        <MentorInformation
          mentor={mentor}
          setAllMentorInfo={setAllMentorInfo}
          onRemoveMentor={onRemoveMentor}
        />
      )}
    </>
  );
};

const MentorInformation = ({ mentor, setAllMentorInfo, onRemoveMentor }) => {
  return (
    <div
      style={{
        position: "absolute",
        width: "43rem",
        height: "45rem",
        borderRadius: "12px",
        background: "#ffffff",
        overflow: "auto",
        fontSize: "1.3rem",
        left: "53rem",
        pointerEvents: "all",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "1.6rem 2rem 1.4rem 2rem",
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
          Suspend Mentor
        </p>
        <ToggleSwitch mentor={mentor} />
      </div>
      <div
        style={{
          padding: "1.3rem 2rem 2.8rem 2rem",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "1.4rem",
          }}
        >
          <div style={{ width: "30%", position: "static", padding: "0" }}>
            <img
              src={
                mentor.picture.includes("images")
                  ? mentor.picture
                  : MentorPlaceholder
              }
              style={{ width: "100%" }}
              alt="Podcast Cover"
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
                fontSize: "1.4rem",
                lineHeight: "1.3em",
                fontWeight: "700",
                marginBottom: "0.8rem",
              }}
            >
              {mentor.fullName}
            </h3>
            <p
              style={{
                marginBottom: "0.3rem",
              }}
            >
              {`Profession: `}
              <span
                style={{
                  fontWeight: "700",
                }}
              >
                {mentor.jobRole}
              </span>
            </p>
            <p
              style={{
                marginBottom: "0.3rem",
              }}
            >
              {`Experience: `}
              <span
                style={{
                  fontWeight: "700",
                }}
              >
                {mentor.levelOfExperience}
              </span>
            </p>

            <p
              style={{
                marginBottom: "0.3rem",
              }}
            >
              {`Current role: `}
              <span
                style={{
                  fontWeight: "700",
                }}
              >
                {mentor.jobRole}
              </span>
            </p>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            backgroundColor: "#c30532",
            borderRadius: "6px",
            color: "#ffffff",
            padding: "1.5rem 1rem",
            marginBottom: "2rem",
          }}
        >
          <p>
            Total Session Completed:{" "}
            <span
              style={{
                fontWeight: "800",
              }}
            >
              {mentor.total_no_session}
            </span>
          </p>
          <p>
            Total Mentoring Time:{" "}
            <span
              style={{
                fontWeight: "800",
              }}
            >
              {mentor.total_incoming_time}
            </span>
          </p>
        </div>
        <div>
          <p style={{ fontWeight: "700" }}>Bio:</p>
          <p
            style={{
              lineHeight: "1.6em",
              padding: "0.5rem 4rem 0 0",
              color: "#828282",
            }}
          >
            {mentor.aboutMe}
          </p>
        </div>
        <p
          style={{
            margin: "1.2rem 0 1.5rem 0",
            fontWeight: "700",
          }}
        >{`LinkedIn: ${mentor.linkedInProfile}`}</p>
        <div>
          Availability Date:
          <p style={{ marginTop: "0.5rem" }}>
            {mentor.available_session
              ? mentor.available_session
              : "No available date"}
          </p>
        </div>
        <div
          style={{
            marginTop: "2.6rem",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <button
            style={{
              marginLeft: "0",
              marginRight: "2rem",
              width: "46%",
              fontWeight: "700",
            }}
            className="btn2Style"
            onClick={() => onRemoveMentor(mentor.userId)}
          >
            Remove Mentor
          </button>

          <button
            style={{
              width: "46%",
              fontWeight: "700",
              background: "none",
              color: "#c3053c",
            }}
            onClick={() => setAllMentorInfo(false)}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

const ToggleSwitch = ({ mentor }) => {
  const [isOn, setIsOn] = useState(false);
  const [toggleIsLoading, setToggleIsLoading] = useState(false);

  useEffect(() => {
    if (mentor.suspended === "0") {
      console.log(0);
      setIsOn(false);
    } else {
      console.log(1);
      setIsOn(true);
    }
  }, [mentor.suspended]);

  const handleToggle = async (userId) => {
    if (!isOn) {
      try {
        setToggleIsLoading(true);
        const response = await axios.post(
          "https://9jadelivery.com/femaletechMobile/public/api/suspendMentor",
          { userId }
        );

        if (response.data && response.data.code === 200) {
          setIsOn(true);
          setToggleIsLoading(false);
        } else {
          console.log("Failed to suspend mentor: ", response.data);
          setToggleIsLoading(false);
        }
      } catch (error) {
        console.log(error.message);
        setToggleIsLoading(false);
      }
    } else {
      try {
        const response = await axios.post(
          "https://9jadelivery.com/femaletechMobile/public/api/liftSuspensionOnMentor",
          { userId }
        );

        if (response.data && response.data.code === 200) {
          setIsOn(false);
        } else {
          console.log("Failed to suspend mentor: ", response.data);
        }
      } catch (error) {
        console.log(error.message);
      }
    }
  };

  return (
    <div
      className="toggle-switch"
      onClick={() => !toggleIsLoading && handleToggle(mentor.userId)}
      style={{ cursor: toggleIsLoading ? "not-allowed" : "pointer" }}
    >
      <div className={`slider ${isOn ? "suspend-mentor" : ""}`}></div>
    </div>
  );
};

export default AllMentors;
