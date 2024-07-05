import React, { useState, useEffect } from "react";
import axios from "axios";
import { ErrorMessage, Loader } from "./AdminStructure1";
import MentorPlaceholder from "../assets/images/resource.png";

export const UpcomingMentorSession = ({ allMentorInfo, setAllMentorInfo }) => {
  const [allUpcomingSessions, setAllUpcomingSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedMentorId, setSelectedMentorId] = useState(null);
  const [meetingLink, setMeetingLink] = useState("");

  useEffect(() => {
    const fetchUpcomingSessions = async () => {
      try {
        setIsLoading(true);
        const response = await axios.post(
          "https://9jadelivery.com/femaletechMobile/public/api/allBookedSessions"
        );
        console.log(response.data);
        setAllUpcomingSessions(response.data);
        setIsLoading(false);
      } catch (error) {
        setErrorMessage(error.message);
        setIsLoading(false);
      }
    };

    fetchUpcomingSessions();
  }, [setIsLoading, setErrorMessage]);

  const handleInputChange = ({ target }) => {
    setMeetingLink(target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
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
          {allUpcomingSessions &&
            allUpcomingSessions.length > 0 &&
            allUpcomingSessions.map((item, index) => (
              <UpcomingSession
                upcomingSession={item}
                key={index}
                selectedMentorId={selectedMentorId}
                setSelectedMentorId={setSelectedMentorId}
                onSubmit={handleSubmit}
                onInputChange={handleInputChange}
                meetingLink={meetingLink}
              />
            ))}
        </ul>
      )}
    </>
  );
};

const UpcomingSession = ({
  upcomingSession,
  selectedMentorId,
  setSelectedMentorId,
  onSubmit,
  onInputChange,
  meetingLink,
}) => {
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
                upcomingSession.mentorImage.includes("images")
                  ? upcomingSession.mentorImage
                  : MentorPlaceholder
              }
              style={{ width: "100%" }}
              alt="Mentor"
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
              {upcomingSession.mentorName}
            </h3>
            <p>
              {`Profession: `}
              <span
                style={{
                  fontWeight: "700",
                  color: "#000000",
                }}
              >
                {upcomingSession.mentorProfession}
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
                upcomingSession.menteeImage.includes("images")
                  ? upcomingSession.menteeImage
                  : MentorPlaceholder
              }
              style={{ width: "100%" }}
              alt="Mentee"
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
              {upcomingSession.menteeName}
            </h3>
            <p>
              {`Profession: `}
              <span
                style={{
                  fontWeight: "700",
                  color: "#000000",
                }}
              >
                {upcomingSession.menteeProfession}
              </span>
            </p>
          </div>
        </div>
        <div
          style={{
            margin: "0.5rem 0",
          }}
        >
          <p
            style={{
              fontSize: "1.3rem",
            }}
          >
            Session Date & Time:
          </p>
          <p
            style={{
              fontSize: "1.3rem",
              marginTop: "0.5rem",
            }}
          >{`${upcomingSession.startSession} - ${upcomingSession.session_date}`}</p>
        </div>
        <div
          style={{
            border: "1px solid #c30532",
            borderRadius: "6px",
            padding: "0.7rem 1rem 0.7rem 1.2rem",
          }}
        >
          <form onSubmit={onSubmit}>
            <input
              type="text"
              name="meetingLink"
              value={meetingLink}
              onChange={onInputChange}
              placeholder="Meeting Schedule Link"
              style={{
                border: "none",
                outline: "none",
              }}
            />
            <button
              type="submit"
              className="btn2Style"
              style={{
                background: "#c30532",
                textTransform: "capitalize",
                fontSize: "1.2rem",
                padding: "1.2rem 3rem",
                margin: "0",
              }}
            >
              Send
            </button>
          </form>
        </div>
      </li>

      {/* {allMentorInfo && selectedMentorId === upcomingSession.id && (
        <MentorInformation
          upcomingSession={upcomingSession}
          setAllMentorInfo={setAllMentorInfo}
        />
      )} */}
    </>
  );
};

export default UpcomingMentorSession;
