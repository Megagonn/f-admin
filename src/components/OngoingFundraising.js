import React, { useState, useEffect } from "react";
import axios from "axios";
import { ErrorMessage, Loader } from "./AdminStructure1";
import MentorPlaceholder from "../assets/images/resource.png";

export const OngoingFundraising = ({
  allMentorInfo,
  setAllMentorInfo,
  apiData,
  isLoading,
  errorMessage,
  mentorReviews,
  setMentorReviews,
  confirmBox,
  setConfirmBox,
  setIsLoading,
}) => {
  const [selectedFundraiseId, setSelectedFundraiseId] = useState(null);

  const handleRemoveMentor = async (userId) => {
    try {
      setIsLoading(true);
      const response = await axios.post(
        "https://9jadelivery.com/femaletechMobile/public/api/rejectMentor",
        { userId }
      );
      if (response.status === 200) {
        setIsLoading(false);
        setConfirmBox(false);
        setAllMentorInfo(false);
      } else {
        console.log("Failed to admit mentor: ", response.data);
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
              <OngoingFundraise
                fundraise={item}
                key={index}
                allMentorInfo={allMentorInfo}
                setAllMentorInfo={setAllMentorInfo}
                mentorReviews={mentorReviews}
                setMentorReviews={setMentorReviews}
                selectedFundraiseId={selectedFundraiseId}
                setSelectedFundraiseId={setSelectedFundraiseId}
                onRemoveMentor={handleRemoveMentor}
                confirmBox={confirmBox}
                setConfirmBox={setConfirmBox}
                isLoading={isLoading}
              />
            ))}
        </ul>
      )}
    </>
  );
};

const OngoingFundraise = ({
  fundraise,
  allMentorInfo,
  setAllMentorInfo,
  selectedFundraiseId,
  setSelectedFundraiseId,
  onRemoveMentor,
  confirmBox,
  setConfirmBox,
  isLoading,
}) => {
  const handleLearnMoreClick = () => {
    setSelectedFundraiseId(fundraise.id);
    setAllMentorInfo(true);
  };

  return (
    <>
      <li>
        <div style={{ width: "30%", position: "static", padding: "0" }}>
          <img
            src={
              fundraise?.crowdCoverImage?.includes("images")
                ? fundraise.crowdCoverImage
                : MentorPlaceholder
            }
            style={{ width: "100%", height: "111px", objectFit: "cover" }}
            alt="Fundraiser Cover"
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
            {fundraise.fundName}
          </h3>
          <p>
            {`Fundraiser: `}
            <span
              style={{
                fontWeight: "700",
                color: "#000000",
              }}
            >
              {fundraise.raiserName}
            </span>
          </p>
          <p>
            {`Date launched: `}
            <span
              style={{
                fontWeight: "700",
                color: "#000000",
              }}
            >
              {fundraise.launchDate}
            </span>
          </p>
          <p>
            {`Campaign goal: `}
            <span
              style={{
                fontWeight: "700",
                color: "#000000",
              }}
            >
              {fundraise.currency}
              {fundraise.campaignGoal}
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

      {allMentorInfo && selectedFundraiseId === fundraise.id && (
        <FundraiseInformation
          fundraise={fundraise}
          setAllMentorInfo={setAllMentorInfo}
          setConfirmBox={setConfirmBox}
          setSelectedFundraiseId={setSelectedFundraiseId}
        />
      )}

      {confirmBox && selectedFundraiseId === fundraise.id && (
        <DeleteConfirmation
          fundraise={fundraise}
          setConfirmBox={setConfirmBox}
          setAllMentorInfo={setAllMentorInfo}
          onRemoveMentor={onRemoveMentor}
          isLoading={isLoading}
        />
      )}
    </>
  );
};

const FundraiseInformation = ({ fundraise, setAllMentorInfo }) => {
  const [donors, setDonors] = useState([]);
  const [memberIsLoading, setMemberIsLoading] = useState(null);

  useEffect(() => {
    const fetchDonors = async () => {
      setMemberIsLoading(true);
      try {
        const response = await axios.get(
          "https://9jadelivery.com/femaletechMobile/public/api/getCrowdFundingDonors",
          {
            params: {
              id: fundraise.id,
            },
          }
        );
        setMemberIsLoading(false);
        setDonors(response.data);
      } catch (error) {
        setMemberIsLoading(false);
        console.log(error);
      }
    };

    fetchDonors();
  }, [setDonors, fundraise.id, setMemberIsLoading]);

  return (
    <div
      style={{
        position: "absolute",
        width: "43rem",
        height: "54rem",
        borderRadius: "12px",
        background: "#ffffff",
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
          padding: "1.4rem 2rem 1.2rem",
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
          Suspend Ongoing Campaign
        </p>
        <ToggleSwitch fundraise={fundraise} />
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
                fundraise?.crowdCoverImage?.includes("images")
                  ? fundraise.crowdCoverImage
                  : MentorPlaceholder
              }
              style={{ width: "100%" }}
              alt="Mentor Cover"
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
              {fundraise.fundName}
            </h3>
            <p
              style={{
                marginBottom: "0.5rem",
              }}
            >
              {`Date launched: `}
              <span
                style={{
                  fontWeight: "700",
                }}
              >
                {fundraise.launchDate}
              </span>
            </p>
            <p
              style={{
                marginBottom: "0.5rem",
              }}
            >
              {`Campaign goal: `}
              <span
                style={{
                  fontWeight: "700",
                }}
              >
                {fundraise.currency}
                {fundraise.campaignGoal}
              </span>
            </p>

            <p
              style={{
                marginBottom: "0.5rem",
              }}
            >
              {`Amount raised: `}
              <span
                style={{
                  fontWeight: "700",
                }}
              >
                {fundraise.currency}
                {fundraise.amountDonated}
              </span>
            </p>

            <p
              style={{
                marginBottom: "1.2rem",
              }}
            >
              {`Days left: `}
              <span
                style={{
                  fontWeight: "700",
                }}
              >
                {fundraise.daysLeft}{" "}
                {fundraise.daysLeft > 0
                  ? fundraise.daysLeft === 1
                    ? "day"
                    : "days"
                  : ""}
              </span>
            </p>
          </div>
        </div>
        <div>
          <p style={{ fontWeight: "700" }}>Campaign description:</p>
          <p
            style={{
              lineHeight: "1.6em",
              padding: "0.5rem 4rem 0 0",
              color: "#828282",
            }}
          >
            {fundraise.description}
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
            Fundraiser
          </h5>
          <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
            <div style={{ width: "10%" }}>
              <img
                src={
                  fundraise.raiserPicture.includes("images")
                    ? fundraise.raiserPicture
                    : MentorPlaceholder
                }
                style={{
                  borderRadius: "100px",
                  height: "3rem",
                  objectFit: "cover",
                }}
                alt="Applicant Cover"
                className="mindfulness-cover"
              />
            </div>
            <div>
              <h4
                style={{
                  fontSize: "1.25rem",
                  lineHeight: "1.3em",
                  fontWeight: "600",
                }}
              >
                {fundraise.raiserName}
              </h4>
              <p
                style={{
                  fontSize: "1rem",
                  color: "#828282",
                  lineHeight: "1.25em",
                }}
              >
                {fundraise.raiserEmail}
              </p>
            </div>
          </div>
        </div>
        <AllDonors donorsData={donors} memberIsLoading={memberIsLoading} />
        <div
          style={{
            marginTop: "4rem",
          }}
        >
          <button
            style={{
              padding: "0.7rem 1rem",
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
    </div>
  );
};

const AllDonors = ({ donorsData, memberIsLoading }) => {
  return (
    <div
      style={{
        marginTop: "2.8rem",
      }}
    >
      <h5
        style={{
          fontSize: "1.2rem",
          fontWeight: "600",
          marginBottom: "0.8rem",
        }}
      >
        Donors
      </h5>

      {memberIsLoading ? (
        <Loader />
      ) : (
        <ul
          style={{
            display: "block",
          }}
        >
          {donorsData && donorsData.length > 0 ? (
            donorsData.map((item, index) => (
              <DonorItem donor={item} key={index} />
            ))
          ) : (
            <p>No donor found</p>
          )}
        </ul>
      )}
    </div>
  );
};


const DonorItem = ({ donor }) => {
  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        border: "1px solid #E2E2E2",
        margin: "1rem 0",
        padding: "1rem",
        justifyContent: "space-between",
        width: "100%",
      }}
    >
      <div
        style={{
          position: "static",
          gap: "5px",
          width: "80%",
        }}
      >
        <div
          style={{
            width: "8%",
            position: "static",
            padding: "0",
          }}
        >
          <img
            src={
              donor.picture.includes("images")
                ? donor.picture
                : MentorPlaceholder
            }
            style={{
              width: "100%",
              borderRadius: "100px",
              height: "2.5rem",
              objectFit: "cover",
            }}
            alt="member"
          />
        </div>
        <div>
          <h6
            style={{
              fontSize: "1.15rem",
              fontWeight: "500",
              color: "#212529",
            }}
          >
            {donor.fullName}
          </h6>
          <p
            style={{
              fontSize: "0.9rem",
              color: "#828282",
            }}
          >
            {donor.email}
          </p>
        </div>
      </div>
      <div>
        <p
          style={{
            fontSize: "1.15rem",
            fontWeight: "500",
          }}
        >
          {donor.currency}
          {donor.amount}
        </p>
        <p style={{ fontSize: "0.9rem", color: "#828282" }}>
          {formatRelativeTime(donor.date)}
        </p>
      </div>
    </li>
  );
};

const ToggleSwitch = ({ fundraise }) => {
  const [isOn, setIsOn] = useState(false);
  const [toggleIsLoading, setToggleIsLoading] = useState(false);

  useEffect(() => {
    if (fundraise.status === "Suspended") {
      setIsOn(true);
    } else {
      setIsOn(false);
    }
  }, [fundraise.status]);

  const handleToggle = async (fundraiseId) => {
    if (!isOn) {
      try {
        setToggleIsLoading(true);
        const response = await axios.patch(
          "https://9jadelivery.com/femaletechMobile/public/api/adminReactToCrowdFunding",
          { id: fundraiseId, status: "Suspended" }
        );

        if (response.data && response.data.code === 200) {
          setIsOn(true);
          setToggleIsLoading(false);
        } else {
          console.log("Failed to suspend fundraise: ", response.data);
          setToggleIsLoading(false);
        }
      } catch (error) {
        console.log(error.message);
        setToggleIsLoading(false);
      }
    } else {
      try {
        const response = await axios.patch(
          "https://9jadelivery.com/femaletechMobile/public/api/adminReactToCrowdFunding",
          { id: fundraiseId, status: "Accepted" }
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
      onClick={() => !toggleIsLoading && handleToggle(fundraise.id)}
      style={{ cursor: toggleIsLoading ? "not-allowed" : "pointer" }}
    >
      <div className={`slider ${isOn ? "suspend-mentor" : ""}`}></div>
    </div>
  );
};

const DeleteConfirmation = ({
  mentor,
  setAllMentorInfo,
  setConfirmBox,
  onRemoveMentor,
  isLoading,
}) => {
  const handleConfirmationCancel = () => {
    setAllMentorInfo(true);
    setConfirmBox(false);
  };
  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "43rem",
        height: "20rem",
        borderRadius: "12px",
        background: "#ffffff",
        overflow: "auto",
        fontSize: "1.3rem",
        left: "53rem",
        pointerEvents: "all",
        zIndex: 999,
      }}
    >
      <p
        style={{
          fontSize: "3rem",
          textAlign: "center",
        }}
      >
        Are you sure you want to remove mentor?
      </p>
      <div
        style={{
          margin: "2.6rem 0",
          display: "flex",
          gap: "2rem",
          justifyContent: "space-between",
        }}
      >
        <button
          style={{
            width: "46%",
            marginLeft: "2rem",
            fontWeight: "700",
            background: "none",
            color: "#c3053c",
            textTransform: "none",
            fontSize: "1.2rem",
          }}
          onClick={handleConfirmationCancel}
        >
          Cancel
        </button>

        <button
          style={{
            marginLeft: "0",
            marginRight: "2rem",
            width: "46%",
            fontWeight: "700",
            textTransform: "none",
            fontSize: "1.2rem",
            cursor: isLoading ? "not-allowed" : "pointer",
          }}
          className="btn2Style"
          onClick={() => onRemoveMentor(mentor.userId)}
        >
          Remove Mentor
        </button>
      </div>
    </div>
  );
};

const formatRelativeTime = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date; // difference in ms

  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffMinutes < 60) {
    return `About ${diffMinutes}min ago`;
  } else if (diffHours < 24) {
    return `About ${diffHours}hr ago`;
  } else {
    return `About ${diffDays}d ago`;
  }
};

export default OngoingFundraising;
