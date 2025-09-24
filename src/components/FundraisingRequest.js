import React, { useState } from "react";
// import axios from "axios";
import { ErrorMessage, Loader } from "./AdminStructure1";
import MentorPlaceholder from "../assets/images/resource.png";

export const FundraisingRequest = ({
  allMentorInfo,
  setAllMentorInfo,
  apiData,
  isLoading,
  setIsLoading,
  errorMessage,
}) => {
  const [selectedFundraiseId, setSelectedFundraiseId] = useState(null);

  const handleAcceptFundraising = (fundraiseId) => {
    const acceptMentor = async () => {
      try {
        setIsLoading(true);
        // const response = await axios.patch(
        //   "https://9jadelivery.com/femaletechMobile/public/api/adminReactToCrowdFunding",
        //   {  id: fundraiseId, status: "Accepted" }
        // );
        // console.log(response.data);
        // if (response.status === 200) {
        //   setIsLoading(false);
        //   setAllMentorInfo(false);
        // } else {
        //   console.log("Failed to accept fundraising: ", response.data);
        // }
        alert("Accept functionality implemented");
        setAllMentorInfo(false);
      } catch (error) {
        setIsLoading(false);
        console.log(error.message);
      }
    };

    acceptMentor();
  };

  const handleRejectFundraising = async (fundraiseId) => {
    try {
      setIsLoading(true);
      // const response = await axios.patch(
      //   "https://9jadelivery.com/femaletechMobile/public/api/adminReactToCrowdFunding",
      //   {  id: fundraiseId, status: "Declined" }
      // );
      // console.log(response.data);
      // if (response.status === 200) {
      //   setIsLoading(false);
      //   setAllMentorInfo(false);
      // } else {
      //   console.log("Failed to reject fundraising: ", response.data);
      // }
      alert("Reject functionality implemented");
      setAllMentorInfo(false);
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
              <Request
                fundraise={item}
                key={index}
                allMentorInfo={allMentorInfo}
                setAllMentorInfo={setAllMentorInfo}
                selectedFundraiseId={selectedFundraiseId}
                setSelectedFundraiseId={setSelectedFundraiseId}
                onAcceptFundraising={handleAcceptFundraising}
                onRejectFundraising={handleRejectFundraising}
                isLoading={isLoading}
              />
            ))}
        </ul>
      )}
    </>
  );
};

const Request = ({
  fundraise,
  allMentorInfo,
  setAllMentorInfo,
  selectedFundraiseId,
  setSelectedFundraiseId,
  onAcceptFundraising,
  onRejectFundraising,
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
        <FundraisingInformation
          fundraise={fundraise}
          setAllMentorInfo={setAllMentorInfo}
          onAcceptFundraising={onAcceptFundraising}
          onRejectFundraising={onRejectFundraising}
          isLoading={isLoading}
        />
      )}
    </>
  );
};

const FundraisingInformation = ({
  fundraise,
  setAllMentorInfo,
  onAcceptFundraising,
  onRejectFundraising,
  isLoading,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        width: "38rem",
        height: "61rem",
        borderRadius: "12px",
        background: "#ffffff",
        padding: "1.3rem 2rem 1.8rem 2rem",
        overflow: "auto",
        fontSize: "1.3rem",
        left: "53rem",
        zIndex: "999",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: "1rem",
        }}
      >
        <button
          style={{
            padding: "0.7rem 1rem",
            fontSize: "1.4rem",
            background: "none",
          }}
          onClick={() => setAllMentorInfo(false)}
        >
          X
        </button>
      </div>
      <div
      // style={{
      //   padding: "1.3rem 2rem 2.8rem 2rem",
      // }}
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
              {`Campaign Duration: `}
              <span
                style={{
                  fontWeight: "700",
                }}
              >
                {fundraise.campaignDuration}{" "}
                {fundraise.campaignDuration > 0
                  ? fundraise.campaignDuration === 1
                    ? "day"
                    : "days"
                  : ""}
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
      </div>
      <div
        style={{
          marginTop: "2rem",
        }}
      >
        <p
          style={{
            marginBottom: "0.8rem",
          }}
        >
          {`Country: `}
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
            marginBottom: "0.8rem",
          }}
        >
          {`Address: `}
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
            marginBottom: "0.8rem",
          }}
        >
          {`Who are you raising the money for? : `}
          <span
            style={{
              fontWeight: "700",
            }}
          >
            {fundraise.whoFor}
          </span>
        </p>
        <p
          style={{
            marginBottom: "0.8rem",
          }}
        >
          {`Funding type: `}
          <span
            style={{
              fontWeight: "700",
            }}
          >
            {fundraise.fundingType}
          </span>
        </p>
        <p
          style={{
            marginBottom: "0.8rem",
          }}
        >
          {`Currency: `}
          <span
            style={{
              fontWeight: "700",
            }}
          >
            {fundraise.currency}
          </span>
        </p>
        <p
          style={{
            marginBottom: "0.8rem",
          }}
        >
          {`Bank Verification Number: `}
          <span
            style={{
              fontWeight: "700",
            }}
          >
            {fundraise.bvn}
          </span>
        </p>
        <p
          style={{
            marginBottom: "0.8rem",
          }}
        >
          {`Account Name: `}
          <span
            style={{
              fontWeight: "700",
            }}
          >
            {fundraise.accountName}
          </span>
        </p>
        <p
          style={{
            marginBottom: "0.8rem",
          }}
        >
          {`Account Number: `}
          <span
            style={{
              fontWeight: "700",
            }}
          >
            {fundraise.accountNumber}
          </span>
        </p>
        <p
          style={{
            marginBottom: "0.8rem",
          }}
        >
          {`Bank Statement: `}
          <span
            style={{
              fontWeight: "700",
            }}
          >
            Uploaded <a href={fundraise.bankStatement} style={{
            fontSize: "12px", fontWeight: "400", color: "#C30532", textDecoration: "underline"
          }} target="_blank" rel="noreferrer">Click to view document</a>
          </span>
        </p>
      </div>
      <div
        style={{
          marginTop: "2.3rem",
        }}
      >
        <button
          style={{
            marginLeft: "0",
            marginRight: "2rem",
            width: "46%",
            fontWeight: "700",
            cursor: isLoading ? "not-allowed" : "pointer",
          }}
          className="btn2Style"
          onClick={() => onAcceptFundraising(fundraise.id)}
        >
          Accept
        </button>
        <button
          style={{
            width: "46%",
            fontWeight: "700",
            cursor: isLoading ? "not-allowed" : "pointer",
          }}
          className="btn1Style"
          onClick={() => onRejectFundraising(fundraise.id)}
        >
          Reject
        </button>
      </div>
    </div>
  );
};

export default FundraisingRequest;
