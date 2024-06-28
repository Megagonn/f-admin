import React, { useState, useEffect } from "react";
import axios from "axios";
import { ErrorMessage, Loader } from "./AdminStructure1";
import MentorPlaceholder from "../assets/images/resource.png";

export const MentorshipRequest = ({
  onDelete,
  setItemToEdit,
  setEditMode,
  setMenu2Active,
  menuLength,
  setFilePreview,
  setcoverImagePreview,
}) => {
  const [allMentorRequests, setAllMentorRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchPodcasts = async () => {
      try {
        setIsLoading(true);
        const response = await axios.post(
          "https://9jadelivery.com/femaletechMobile/public/api/mentorRequest"
        );
        setAllMentorRequests(response.data);
        setIsLoading(false);
      } catch (error) {
        setErrorMessage(error.message);
        setIsLoading(false);
      }
    };

    fetchPodcasts();
  }, [setIsLoading, setErrorMessage]);

  const handlePodcastEdit = (id) => {
    const fetch = async () => {
      try {
        const response = await axios.post(
          "https://9jadelivery.com/femaletechMobile/public/api/getPodcast",
          { id: id }
        );
        if (response.data) {
          console.log(response.data);
          setItemToEdit(response.data);
          setEditMode(true);
          setFilePreview(true);
          setcoverImagePreview(true);
          setMenu2Active(menuLength);
        }
      } catch (error) {
        setErrorMessage(error.message);
        setIsLoading(false);
      }
    };

    fetch();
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
          {allMentorRequests &&
            allMentorRequests.length > 0 &&
            allMentorRequests.map((item, index) => (
              <MentorRequest
                mentorRequest={item}
                key={index}
                onDelete={onDelete}
                handlePodcastEdit={handlePodcastEdit}
              />
            ))}
        </ul>
      )}
    </>
  );
};

const MentorRequest = ({ mentorRequest, onDelete, handlePodcastEdit }) => {
  return (
    <li>
      <div style={{ width: "30%", position: "static", padding: "0" }}>
        <img
          src={
            mentorRequest.picture.includes("images")
              ? mentorRequest.picture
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
            fontWeight: "600",
            marginBottom: "0.5rem",
          }}
        >
          {mentorRequest.fullName}
        </h3>
        <p>{`Profession: ${mentorRequest.jobRole}`}</p>
        <p>{`Experience: ${mentorRequest.levelOfExperience}`}</p>
        <p>{`Current role: ${mentorRequest.jobRole}`}</p>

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
        >
          <span>Learn More</span>
          <span
            style={{
              fontSize: "1.2rem",
              marginLeft: "0.3rem",
              marginTop: "0.3rem",
            }}
          >
            &gt;
          </span>
        </button>
      </div>
    </li>
  );
};

const MentorInformation = () => {
  return <div></div>;
};

export default MentorshipRequest;
