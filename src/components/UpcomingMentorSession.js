import React, { useState, useEffect } from "react";
// import axios from "axios";
import { ErrorMessage, Loader } from "./AdminStructure1";
import MentorPlaceholder from "../assets/images/resource.png";

export const UpcomingMentorSession = ({ allMentorInfo, setAllMentorInfo }) => {
  const [allMentors, setAllMentors] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedMentorId, setSelectedMentorId] = useState(null);

  useEffect(() => {
    // const fetchMentors = async () => {
    //   try {
    //     setIsLoading(true);
    //     const response = await axios.post(
    //       "https://9jadelivery.com/femaletechMobile/public/api/allMentor"
    //     );
    //     console.log(response.data);
    //     setAllMentors(response.data);
    //     setIsLoading(false);
    //   } catch (error) {
    //     setErrorMessage(error.message);
    //     setIsLoading(false);
    //   }
    // };

    const fetchUpcomingSession = () => {
      try {
        setIsLoading(true);

        setAllMentors([
          {
            id: "1",
            fullName: "Comfort Gift",
            jobRole: "Business analyst",
            date: "Wed, November 5",
            time: "2pm - 3pm",
            picture:
              "https://9jadelivery.com/femaletechMobile/storage/app/images/4344.jpg",
          },
        ]);
        setIsLoading(false);
      } catch (error) {
        setErrorMessage(error.message);
        setIsLoading(false);
      }
    };

    fetchUpcomingSession();
  }, [setIsLoading, setErrorMessage]);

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
          {allMentors &&
            allMentors.length > 0 &&
            allMentors.map((item, index) => (
              <UpcomingSession
                upcomingSession={item}
                key={index}
                allMentorInfo={allMentorInfo}
                setAllMentorInfo={setAllMentorInfo}
                selectedMentorId={selectedMentorId}
                setSelectedMentorId={setSelectedMentorId}
              />
            ))}
        </ul>
      )}
    </>
  );
};

const UpcomingSession = ({
  upcomingSession,
  allMentorInfo,
  setAllMentorInfo,
  selectedMentorId,
  setSelectedMentorId,
}) => {
  const handleLearnMoreClick = () => {
    setSelectedMentorId(upcomingSession.id);
    setAllMentorInfo(true);
  };

  return (
    <>
      <li
        style={{
          padding: "1.2rem",
          display: "flex",
          alignItems: "flex-start",
          flexDirection: "column",
          gap: "0.7rem",
        }}
      >
        <div style={{ position: "static", padding: "0" }}>
          <div style={{ width: "20%" }}>
            <img
              src={
                upcomingSession.picture.includes("images")
                  ? upcomingSession.picture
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
              marginLeft: "1rem",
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
              {upcomingSession.fullName}
            </h3>
            <p>
              {`Profession: `}
              <span
                style={{
                  fontWeight: "700",
                  color: "#000000",
                }}
              >
                {upcomingSession.jobRole}
              </span>
            </p>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            borderBottom: "1px solid #B1B1B1",
            paddingBottom: "0.7rem",
          }}
        >
          <div style={{ width: "20%", padding: "0" }}>
            <img
              src={
                upcomingSession.picture.includes("images")
                  ? upcomingSession.picture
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
              marginLeft: "1rem",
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
              {upcomingSession.fullName}
            </h3>
            <p>
              {`Profession: `}
              <span
                style={{
                  fontWeight: "700",
                  color: "#000000",
                }}
              >
                {upcomingSession.jobRole}
              </span>
            </p>
          </div>
        </div>
        <div>
          <p>Session Date & Time:</p>
          <p>{`${upcomingSession.date} . ${upcomingSession.time}`}</p>
        </div>
        <div>
          <input
            type="text"
            name="meetingLink"
            value={meetingLink}
            onChange={handleInputChange}
            placeholder="Meeting Schedule Link"
          />
          <button type="submit" className="continue btn2Style">
            {editMode ? "Update event" : "List event"}
          </button>
        </div>
      </li>

      {allMentorInfo && selectedMentorId === upcomingSession.id && (
        <MentorInformation
          upcomingSession={upcomingSession}
          setAllMentorInfo={setAllMentorInfo}
        />
      )}
    </>
  );
};


sfc


const Toggle = () => {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn((prevState) => !prevState);
  };

  return (
    <div className="toggle-switch" onClick={handleToggle}>
      <div className={`slider ${isOn ? "on" : ""}`}></div>
    </div>
  );
};

export default UpcomingMentorSession;
