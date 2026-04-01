import React, { useState, useEffect } from "react";
import axios from "axios";
import { ErrorMessage, Loader } from "./AdminStructure1.js";
import Topographic from "../assets/images/topographic.png";
import Team from "../assets/images/team.png";
import AllMembers, { ToggleSwitch } from "./AllMembers.js";
import AllNotifications from "./AllNotifications.js";
import PieChart from "./PieChart.js";
import Histogram from "./Histogram.js";
import SwitchRoleModal from "./SwitchRoleModal.js";

export const DashboardAnalytics = ({
  financeBudget,
  setIsActive,
  confirmBox,
  setConfirmBox,
  confirmBox2,
  setConfirmBox2,
  mentorReviews,
  setMentorReviews,
  adminDetails,
}) => {
  const [mobileAnalytics, setMoblieAnalytics] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [recentActions, setRecentActions] = useState([]);
  const [events, setEvents] = useState([]);
  const [currentMember, setCurrentMember] = useState({});
  const [membersCardNumber, setMembersCardNumber] = useState(1);
  const [locations, setLocations] = useState([]);
  const [values, setValues] = useState([]);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setIsLoading(true);
        const response = await axios.post(
          "https://9jadelivery.com/femaletechMobile/public/api/analytics"
        );
        setMoblieAnalytics(response.data);
        setRecentActions(response.data.recentActivities?.slice(-6).reverse());
        setLocations(
          response.data.countries.map((country) => country.location)
        );
        setValues(response.data.countries.map((country) => country.value));
        setIsLoading(false);
      } catch (error) {
        setErrorMessage(error.message);
        setIsLoading(false);
      }
    };

    fetchAnalytics();
  }, [setIsLoading, setErrorMessage]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.post(
          "https://9jadelivery.com/femaletechMobile/public/api/getEvent"
        );
        setEvents(response.data.present);
      } catch (error) {
        setErrorMessage(error.message);
      }
    };

    fetchEvents();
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
        <>


          <div
            style={{
              display: "flex",
              gap: "1.7rem",
              padding: "3rem 1.5rem 5rem 2rem",
              fontFamily: "Raleway, sans-serif",
            }}
            className="analytics"
          >
            <div
              style={{
                width: "73%",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: "1.5rem",
                }}
              >
                <MembersCard
                  icon={
                    <svg
                      width="33"
                      height="32"
                      viewBox="0 0 45 44"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="0.015625"
                        width="44"
                        height="44"
                        rx="22"
                        fill="#C30532"
                        fill-opacity="0.1"
                      />
                      <g clip-path="url(#clip0_8425_21854)">
                        <path
                          d="M22.0156 20C22.0066 20 21.9966 20 21.9876 20C21.7616 19.991 21.5516 19.881 21.4156 19.7L20.1406 18H17.7656C16.8006 18 16.0156 17.215 16.0156 16.25V11.75C16.0156 10.785 16.8006 10 17.7656 10H26.2656C27.2306 10 28.0156 10.785 28.0156 11.75V16.25C28.0156 17.215 27.2306 18 26.2656 18H24.1056L22.5796 19.744C22.4376 19.907 22.2316 20 22.0156 20ZM17.7656 11.5C17.6276 11.5 17.5156 11.612 17.5156 11.75V16.25C17.5156 16.388 17.6276 16.5 17.7656 16.5H20.5156C20.7516 16.5 20.9736 16.611 21.1156 16.8L22.0606 18.06L23.2016 16.757C23.3436 16.593 23.5496 16.5 23.7656 16.5H26.2656C26.4036 16.5 26.5156 16.388 26.5156 16.25V11.75C26.5156 11.612 26.4036 11.5 26.2656 11.5H17.7656Z"
                          fill="#C30532"
                        />
                        <path
                          d="M30.0155 21C30.0055 21 29.9955 21 29.9865 21C29.7595 20.991 29.5495 20.88 29.4145 20.699L28.6245 19.639C28.3765 19.307 28.4455 18.837 28.7775 18.589C29.1105 18.341 29.5795 18.41 29.8275 18.742L30.0625 19.058L31.2015 17.757C31.3435 17.593 31.5495 17.5 31.7655 17.5H32.2655C32.4015 17.5 32.5155 17.386 32.5155 17.25V12.75C32.5155 12.614 32.4015 12.5 32.2655 12.5H30.7655C30.3515 12.5 30.0155 12.164 30.0155 11.75C30.0155 11.336 30.3515 11 30.7655 11H32.2655C33.2305 11 34.0155 11.785 34.0155 12.75V17.25C34.0155 18.215 33.2305 19 32.2655 19H32.1055L30.5795 20.744C30.4375 20.907 30.2315 21 30.0155 21Z"
                          fill="#C30532"
                        />
                        <path
                          d="M14.0156 21C13.7996 21 13.5936 20.907 13.4516 20.744L11.9256 19H11.7656C10.8006 19 10.0156 18.215 10.0156 17.25V12.75C10.0156 11.785 10.8006 11 11.7656 11H13.2656C13.6796 11 14.0156 11.336 14.0156 11.75C14.0156 12.164 13.6796 12.5 13.2656 12.5H11.7656C11.6296 12.5 11.5156 12.614 11.5156 12.75V17.25C11.5156 17.386 11.6296 17.5 11.7656 17.5H12.2656C12.4816 17.5 12.6876 17.593 12.8296 17.756L13.9686 19.057L14.2036 18.741C14.4516 18.409 14.9206 18.34 15.2536 18.588C15.5856 18.836 15.6546 19.306 15.4066 19.638L14.6166 20.698C14.4816 20.88 14.2716 20.991 14.0446 21C14.0356 21 14.0256 21 14.0156 21Z"
                          fill="#C30532"
                        />
                        <path
                          d="M30.0156 27C28.9126 27 28.0156 26.103 28.0156 25C28.0156 23.897 28.9126 23 30.0156 23C31.1186 23 32.0156 23.897 32.0156 25C32.0156 26.103 31.1186 27 30.0156 27ZM30.0156 24.5C29.7396 24.5 29.5156 24.724 29.5156 25C29.5156 25.276 29.7396 25.5 30.0156 25.5C30.2916 25.5 30.5156 25.276 30.5156 25C30.5156 24.724 30.2916 24.5 30.0156 24.5Z"
                          fill="#C30532"
                        />
                        <path
                          d="M33.2656 32C32.8516 32 32.5156 31.664 32.5156 31.25V30.75C32.5156 30.061 31.9546 29.5 31.2656 29.5H28.7656C28.3516 29.5 28.0156 29.164 28.0156 28.75C28.0156 28.336 28.3516 28 28.7656 28H31.2656C32.7826 28 34.0156 29.233 34.0156 30.75V31.25C34.0156 31.664 33.6796 32 33.2656 32Z"
                          fill="#C30532"
                        />
                        <path
                          d="M14.0156 27C12.9126 27 12.0156 26.103 12.0156 25C12.0156 23.897 12.9126 23 14.0156 23C15.1186 23 16.0156 23.897 16.0156 25C16.0156 26.103 15.1186 27 14.0156 27ZM14.0156 24.5C13.7396 24.5 13.5156 24.724 13.5156 25C13.5156 25.276 13.7396 25.5 14.0156 25.5C14.2916 25.5 14.5156 25.276 14.5156 25C14.5156 24.724 14.2916 24.5 14.0156 24.5Z"
                          fill="#C30532"
                        />
                        <path
                          d="M10.7656 32C10.3516 32 10.0156 31.664 10.0156 31.25V30.75C10.0156 29.233 11.2486 28 12.7656 28H15.2656C15.6796 28 16.0156 28.336 16.0156 28.75C16.0156 29.164 15.6796 29.5 15.2656 29.5H12.7656C12.0766 29.5 11.5156 30.061 11.5156 30.75V31.25C11.5156 31.664 11.1796 32 10.7656 32Z"
                          fill="#C30532"
                        />
                        <path
                          d="M22.0156 27.5C20.3616 27.5 19.0156 26.154 19.0156 24.5C19.0156 22.846 20.3616 21.5 22.0156 21.5C23.6696 21.5 25.0156 22.846 25.0156 24.5C25.0156 26.154 23.6696 27.5 22.0156 27.5ZM22.0156 23C21.1886 23 20.5156 23.673 20.5156 24.5C20.5156 25.327 21.1886 26 22.0156 26C22.8426 26 23.5156 25.327 23.5156 24.5C23.5156 23.673 22.8426 23 22.0156 23Z"
                          fill="#C30532"
                        />
                        <path
                          d="M26.7656 34C26.3516 34 26.0156 33.664 26.0156 33.25V31.75C26.0156 31.061 25.4546 30.5 24.7656 30.5H19.2656C18.5766 30.5 18.0156 31.061 18.0156 31.75V33.25C18.0156 33.664 17.6796 34 17.2656 34C16.8516 34 16.5156 33.664 16.5156 33.25V31.75C16.5156 30.233 17.7486 29 19.2656 29H24.7656C26.2826 29 27.5156 30.233 27.5156 31.75V33.25C27.5156 33.664 27.1796 34 26.7656 34Z"
                          fill="#C30532"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_8425_21854">
                          <rect
                            width="24"
                            height="24"
                            fill="white"
                            transform="translate(10.0156 10)"
                          />
                        </clipPath>
                      </defs>
                    </svg>
                  }
                  counter={mobileAnalytics?.allUser?.length}
                  text={"Total Members"}
                  setConfirmBox={setConfirmBox}
                  setMembersCardNumber={setMembersCardNumber}
                  number={1}
                />
                <MembersCard
                  icon={
                    <svg
                      width="35"
                      height="32"
                      viewBox="0 0 51 48"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="0.800781"
                        width="50"
                        height="48"
                        rx="22"
                        fill="#C30532"
                        fill-opacity="0.1"
                      />
                      <g clip-path="url(#clip0_8426_21986)">
                        <path
                          d="M27.9678 22.834C28.66 22.834 29.3367 22.6287 29.9123 22.2441C30.4878 21.8595 30.9364 21.3129 31.2014 20.6734C31.4663 20.0338 31.5356 19.3301 31.4005 18.6512C31.2655 17.9722 30.9321 17.3486 30.4426 16.8591C29.9532 16.3696 29.3295 16.0363 28.6506 15.9012C27.9717 15.7662 27.2679 15.8355 26.6284 16.1004C25.9888 16.3653 25.4422 16.8139 25.0576 17.3895C24.673 17.9651 24.4678 18.6418 24.4678 19.334C24.4678 20.2622 24.8365 21.1525 25.4929 21.8089C26.1493 22.4652 27.0395 22.834 27.9678 22.834ZM27.9678 18.1673C28.1985 18.1673 28.4241 18.2357 28.6159 18.3639C28.8078 18.4921 28.9573 18.6743 29.0456 18.8875C29.1339 19.1007 29.157 19.3353 29.112 19.5616C29.067 19.7879 28.9559 19.9958 28.7927 20.1589C28.6296 20.3221 28.4217 20.4332 28.1954 20.4782C27.9691 20.5233 27.7345 20.5001 27.5213 20.4118C27.3081 20.3235 27.1259 20.174 26.9977 19.9822C26.8695 19.7903 26.8011 19.5647 26.8011 19.334C26.8011 19.0246 26.924 18.7278 27.1428 18.509C27.3616 18.2902 27.6584 18.1673 27.9678 18.1673ZM32.7628 22.6707C33.4453 21.6919 33.8113 20.5273 33.8113 19.334C33.8113 18.1407 33.4453 16.9761 32.7628 15.9973C33.0983 15.8893 33.4486 15.8342 33.8011 15.834C34.7294 15.834 35.6196 16.2027 36.276 16.8591C36.9324 17.5155 37.3011 18.4057 37.3011 19.334C37.3011 20.2622 36.9324 21.1525 36.276 21.8089C35.6196 22.4652 34.7294 22.834 33.8011 22.834C33.4486 22.8338 33.0983 22.7787 32.7628 22.6707ZM27.9678 25.1673C20.9678 25.1673 20.9678 29.834 20.9678 29.834V32.1673H34.9678V29.834C34.9678 29.834 34.9678 25.1673 27.9678 25.1673ZM23.3011 29.834C23.3011 29.4957 23.6744 27.5007 27.9678 27.5007C32.0511 27.5007 32.5644 29.3207 32.6344 29.834M40.8011 29.834V32.1673H37.3011V29.834C37.2738 28.9667 37.0741 28.1136 36.7136 27.3244C36.353 26.5352 35.8388 25.8257 35.2011 25.2373C40.8011 25.809 40.8011 29.834 40.8011 29.834ZM21.3644 20.4073L22.7178 22.0523L17.1761 27.594L13.9678 24.094L15.3211 22.7407L17.1761 24.584L21.3644 20.4073Z"
                          fill="#C30532"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_8426_21986">
                          <rect
                            width="28"
                            height="28"
                            fill="white"
                            transform="translate(12.8008 10)"
                          />
                        </clipPath>
                      </defs>
                    </svg>
                  }
                  counter={mobileAnalytics?.partnerOrBusinessFounder?.length}
                  text={"Partners"}
                  setConfirmBox={setConfirmBox}
                  setMembersCardNumber={setMembersCardNumber}
                  number={2}
                />
                <MembersCard
                  icon={
                    <svg
                      width="34"
                      height="33"
                      viewBox="0 0 45 44"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="0.446289"
                        width="44"
                        height="44"
                        rx="22"
                        fill="#C30532"
                        fill-opacity="0.1"
                      />
                      <path
                        d="M34.4463 25.4691C34.4463 24.3372 33.486 23.3902 32.2137 23.1724V20.6409C32.2137 20.4102 32.0791 20.1943 31.8534 20.0629C31.6277 19.9315 31.3396 19.9014 31.0826 19.9825L29.4847 20.4857C28.4354 19.5695 27.1599 18.8795 25.7622 18.4559C27.1357 17.6011 28.0277 16.2303 28.0277 14.6876C28.0277 12.1028 25.5239 10 22.4463 10C19.3687 10 16.8649 12.1028 16.8649 14.6876C16.8649 16.2303 17.7569 17.6011 19.1304 18.4559C17.7326 18.8795 16.4572 19.5696 15.4079 20.4857L13.81 19.9825C13.5529 19.9014 13.2648 19.9315 13.0392 20.0629C12.8135 20.1943 12.6788 20.4102 12.6788 20.6409V23.1724C11.4066 23.3902 10.4463 24.3372 10.4463 25.4691C10.4463 26.601 11.4066 27.5479 12.6788 27.7657V30.4848C12.6788 30.7779 12.8953 31.0403 13.2221 31.1432L22.1523 33.9557C22.3406 34.0147 22.5519 34.0147 22.7402 33.9557L31.6704 31.1432C31.9972 31.0403 32.2137 30.7779 32.2137 30.4848V27.7657C33.486 27.5479 34.4463 26.601 34.4463 25.4691ZM18.5393 14.6876C18.5393 12.8783 20.292 11.4063 22.4463 11.4063C24.6006 11.4063 26.3533 12.8783 26.3533 14.6876C26.3533 16.4969 24.6006 17.9689 22.4463 17.9689C20.292 17.9689 18.5393 16.4969 18.5393 14.6876ZM22.4463 19.3752C24.4078 19.3752 26.2812 19.9706 27.743 21.0343L22.4463 22.7025L17.1496 21.0343C18.6114 19.9706 20.4849 19.3752 22.4463 19.3752ZM12.1207 25.4691C12.1207 24.9521 12.6215 24.5316 13.237 24.5316H13.7951V26.4066H13.237C12.6215 26.4066 12.1207 25.986 12.1207 25.4691ZM14.3533 27.7893C14.9894 27.6804 15.4695 27.2069 15.4695 26.641V24.2972C15.4695 23.7312 14.9894 23.2578 14.3533 23.1489V21.6555L21.6091 23.9407V32.2828L14.3533 29.9976V27.7893ZM23.2835 32.2827V23.9407L30.5393 21.6555V23.1489C29.9032 23.2578 29.423 23.7312 29.423 24.2972V26.641C29.423 27.2069 29.9032 27.6804 30.5393 27.7893V29.9975L23.2835 32.2827ZM31.6556 26.4066H31.0975V24.5316H31.6556C32.2711 24.5316 32.7719 24.9521 32.7719 25.4691C32.7719 25.986 32.2712 26.4066 31.6556 26.4066Z"
                        fill="#C30532"
                      />
                    </svg>
                  }
                  counter={mobileAnalytics?.freeMembers?.length}
                  text={"Founderly Members"}
                  setConfirmBox={setConfirmBox}
                  setMembersCardNumber={setMembersCardNumber}
                  number={3}
                />
              </div>
              <div
                style={{
                  backgroundColor: "#F3F3F3",
                  borderRadius: "6px",
                  margin: "2rem 0",
                  padding: "1rem 1rem 1.5rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <button
                    style={{
                      backgroundColor: "#C30532",
                      color: "#ffffff",
                      padding: "0.8rem 3rem 1rem 1rem",
                      borderRadius: "4px",
                    }}
                    onClick={() => setIsActive(10)}
                  >
                    <span>
                      <svg
                        width="6"
                        height="6"
                        viewBox="0 0 9 9"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect width="9" height="9" rx="4.5" fill="white" />
                      </svg>
                    </span>
                    <span
                      style={{
                        margin: "0 0.5rem",
                        fontSize: "1.7rem",
                        fontWeight: "500",
                      }}
                    >
                      {mobileAnalytics?.approvedMentors?.length}
                    </span>
                    <span
                      style={{
                        fontWeight: "400",
                        fontSize: "1.1rem",
                      }}
                    >
                      Approved Mentors
                    </span>
                  </button>
                  <Button
                    color={"#000000"}
                    text={"Manage Mentors"}
                    setIsActive={setIsActive}
                    isActiveNumber={10}
                  />
                </div>
                {financeBudget ? (
                  <Finance adminDetails={adminDetails} />
                ) : (
                  <div
                    style={{
                      display: "flex",
                      marginTop: "1.2rem",
                      gap: "1rem",
                    }}
                  >
                    <MentorsCard
                      icon={
                        <img
                          style={{
                            width: "80%",
                          }}
                          src={Team}
                          alt="Team"
                        />
                      }
                      counter={mobileAnalytics?.mentorRequests?.length}
                      buttonText={"Mentor Application"}
                      setIsActive={setIsActive}
                      isActiveNumber={10}
                    />
                    <MentorsCard
                      icon={
                        <img
                          style={{
                            width: "80%",
                          }}
                          src={Team}
                          alt="Team"
                        />
                      }
                      counter={mobileAnalytics?.upcomingSession?.length}
                      buttonText={"Upcoming Sessions"}
                      setIsActive={setIsActive}
                      isActiveNumber={10}
                    />
                    <MentorsCard
                      icon={
                        <svg
                          width="21"
                          height="21"
                          viewBox="0 0 25 25"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M17.7109 12.5C17.7109 12.6803 17.6393 12.8531 17.5119 12.9806C17.3844 13.1081 17.2115 13.1797 17.0313 13.1797H7.96875C7.78849 13.1797 7.61561 13.1081 7.48814 12.9806C7.36068 12.8531 7.28907 12.6803 7.28907 12.5C7.28907 12.3197 7.36068 12.1469 7.48814 12.0194C7.61561 11.8919 7.78849 11.8203 7.96875 11.8203H17.0313C17.2115 11.8203 17.3844 11.8919 17.5119 12.0194C17.6393 12.1469 17.7109 12.3197 17.7109 12.5ZM24.0547 12.5C24.0547 14.7853 23.377 17.0193 22.1074 18.9194C20.8377 20.8196 19.0331 22.3006 16.9218 23.1751C14.8104 24.0497 12.4872 24.2785 10.2458 23.8327C8.00441 23.3868 5.94556 22.2863 4.32961 20.6704C2.71365 19.0544 1.61318 16.9956 1.16734 14.7542C0.721498 12.5128 0.950319 10.1896 1.82487 8.07821C2.69941 5.96687 4.18041 4.16227 6.08056 2.89263C7.98072 1.62298 10.2147 0.945313 12.5 0.945312C15.5634 0.94891 18.5003 2.16743 20.6664 4.33358C22.8326 6.49972 24.0511 9.43661 24.0547 12.5ZM22.6953 12.5C22.6953 10.4836 22.0974 8.5124 20.9771 6.83579C19.8568 5.15918 18.2645 3.85242 16.4016 3.08076C14.5386 2.3091 12.4887 2.1072 10.511 2.50059C8.5333 2.89398 6.71667 3.86499 5.29083 5.29082C3.86499 6.71667 2.89398 8.5333 2.50059 10.511C2.1072 12.4887 2.30911 14.5386 3.08076 16.4016C3.85242 18.2645 5.15918 19.8568 6.83579 20.9771C8.5124 22.0974 10.4836 22.6953 12.5 22.6953C15.203 22.6923 17.7945 21.6172 19.7059 19.7059C21.6172 17.7945 22.6923 15.203 22.6953 12.5Z"
                            fill="#5B5B5B"
                          />
                        </svg>
                      }
                      counter={mobileAnalytics?.suspendedMentors?.length}
                      buttonText={"Suspended Mentors"}
                      setIsActive={setIsActive}
                      isActiveNumber={10}
                    />
                  </div>
                )}
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "1rem",
                }}
              >
                <div
                  style={{
                    backgroundColor: "#F3F3F3",
                    borderRadius: "6px",
                    padding: "2rem 1rem 1.2rem",
                    width: "65%",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <p
                      style={{
                        fontWeight: "700",
                        fontSize: "1.1rem",
                        color: "2C2C2C",
                      }}
                    >
                      Recent Actions
                    </p>
                    <Button
                      color={"#2c2c2cd6"}
                      text={"See all notifications"}
                      setMentorReviews={setMentorReviews}
                    />
                  </div>
                  <table className="recent-actions">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "#BAE6D4",
                        }}
                      >
                        <th
                          colSpan="2"
                          style={{
                            width: "29%",
                            paddingLeft: "1.2rem",
                          }}
                        >
                          User
                        </th>
                        <th
                          colSpan="2"
                          style={{
                            width: "30%",
                          }}
                        >
                          Actions
                        </th>
                        <th
                          colSpan="2"
                          style={{
                            width: "20%",
                          }}
                        >
                          Price
                        </th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentActions?.map((item, index) => {
                        let firstLetter = item?.fullName?.charAt(0);
                        let userPicture;

                        if (item?.picture?.includes("images")) {
                          userPicture = (
                            <div
                              style={{
                                height: "1.9rem",
                                width: "1.9rem",
                              }}
                            >
                              <img
                                style={{
                                  width: "100%",
                                  height: "2rem",
                                  borderRadius: "50%",
                                  objectFit: "cover",
                                }}
                                src={item.picture}
                                alt="User"
                              />
                            </div>
                          );
                        } else {
                          userPicture = (
                            <div
                              style={{
                                background: "#c30532",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                borderRadius: "50%",
                                height: "1.9rem",
                                width: "1.9rem",
                              }}
                            >
                              <p
                                style={{
                                  color: "#ffffff",
                                  fontSize: "0.8rem",
                                }}
                              >
                                {firstLetter}
                              </p>
                            </div>
                          );
                        }

                        return (
                          <tr key={index}>
                            <td
                              style={{
                                paddingLeft: "0.8rem",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  gap: "1rem",
                                  alignItems: "center",
                                }}
                              >
                                <span>{userPicture}</span>
                                <span>{item.fullName}</span>
                              </div>
                            </td>
                            <td></td>
                            <td>{item.what}</td>
                            <td></td>
                            <td
                              style={{
                                fontSize: "1.2rem",
                              }}
                            >
                              {item.amount}
                            </td>
                            <td></td>
                            <td
                              style={{
                                color: "#C30532",
                                fontWeight: "500",
                              }}
                            >
                              {item.status}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    backgroundColor: "#C30532",
                    borderRadius: "6px",
                    padding: "2rem 2.5rem 2rem 1.5rem",
                    width: "35%",
                    height: "13rem",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <h4
                      style={{
                        color: "#FFFFFF",
                        fontSize: "1.3rem",
                        fontWeight: "500",
                      }}
                    >
                      Country summary
                    </h4>
                    <h6
                      style={{
                        color: "#FFFFFF",
                        marginTop: "1.4rem",
                        fontWeight: "200",
                      }}
                    >
                      Total number of countries
                    </h6>
                    <p
                      style={{
                        color: "#FFFFFF",
                        fontWeight: "700",
                        fontSize: "3.5rem",
                        fontFamily: "Lato, sans-serif",
                      }}
                    >
                      {mobileAnalytics?.countries?.length}
                    </p>
                  </div>
                  <div
                    style={{
                      borderRadius: "100%",
                      width: "38%",
                    }}
                  >
                    <PieChart locations={locations} values={values} />
                  </div>
                </div>
              </div>
            </div>
            <div
              style={{
                backgroundColor: "#BAE6D4",
                width: "27%",
                height: "51rem",
                padding: "2.2rem 1.1rem",
                borderRadius: "4px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <p
                  style={{
                    fontWeight: "700",
                    fontSize: "1.1rem",
                    color: "2C2C2C",
                  }}
                >
                  Events
                </p>
                <Button
                  color={"#2c2c2cd6"}
                  text={"See all"}
                  setIsActive={setIsActive}
                  isActiveNumber={2}
                />
              </div>
              <div
                style={{
                  paddingTop: "1.6rem",
                  paddingLeft: "0.6rem",
                }}
              >
                {events?.map((item, index) => (
                  <Event
                    key={index}
                    image={item.eventPicture}
                    title={item.eventName}
                    date={item.date}
                    time={item.time}
                    currency={item.currency}
                    amount={item.amountOfEvent}
                  />
                ))}
              </div>
            </div>
          </div>
          {confirmBox && membersCardNumber === 1 && (
            <AllMembers
              mobileAnalytics={mobileAnalytics}
              setConfirmBox={setConfirmBox}
              membersCardNumber={membersCardNumber}
              setCurrentMember={setCurrentMember}
              setConfirmBox2={setConfirmBox2}
            />
          )}
          {confirmBox && membersCardNumber === 2 && (
            <AllMembers
              mobileAnalytics={mobileAnalytics}
              setConfirmBox={setConfirmBox}
              membersCardNumber={membersCardNumber}
              setCurrentMember={setCurrentMember}
              setConfirmBox2={setConfirmBox2}
            />
          )}
          {confirmBox && membersCardNumber === 3 && (
            <AllMembers
              mobileAnalytics={mobileAnalytics}
              setConfirmBox={setConfirmBox}
              membersCardNumber={membersCardNumber}
              setCurrentMember={setCurrentMember}
              setConfirmBox2={setConfirmBox2}
            />
          )}
          {confirmBox2 && (
            <MemberInformation
              mobileAnalytics={mobileAnalytics}
              currentMember={currentMember}
              setConfirmBox={setConfirmBox}
              setConfirmBox2={setConfirmBox2}
              setIsActive={setIsActive}
              financeBudget={financeBudget}
            />
          )}
          {mentorReviews && (
            <AllNotifications setMentorReviews={setMentorReviews} />
          )}
        </>
      )}
    </>
  );
};

const MembersCard = ({
  icon,
  counter,
  text,
  setConfirmBox,
  setMembersCardNumber,
  number,
}) => {
  return (
    <div
      style={{
        backgroundColor: "#F3F3F3",
        backgroundImage: `url(${Topographic})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "bottom right",
        backgroundSize: "33%",
        borderRadius: "6px",
        width: "32rem",
        height: "9rem",
        padding: "1.7rem 0",
        cursor: "pointer",
      }}
      onClick={() => {
        setConfirmBox(true);
        setMembersCardNumber(number);
      }}
    >
      <div
        style={{
          borderLeft: "2px solid #C30532",
          paddingLeft: "3rem",
          paddingBottom: "0.7rem",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <span>{icon}</span>{" "}
        <span
          style={{
            color: "#C30532",
            fontWeight: "700",
            fontSize: "3.5rem",
            fontFamily: "Lato, sans-serif",
          }}
        >
          {counter}
        </span>
      </div>
      <p
        style={{
          position: "relative",
          bottom: "7px",
          left: "30px",
          fontWeight: "600",
          fontSize: "1.3rem",
        }}
      >
        {text}
      </p>
    </div>
  );
};

const MentorsCard = ({
  icon,
  counter,
  buttonText,
  setIsActive,
  isActiveNumber,
}) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.7rem",
        border: "1px solid #30302d59",
        borderRadius: "4px",
        padding: "0.8rem 1.5rem 1.2rem",
        width: "33%",
      }}
    >
      <div
        style={{
          marginTop: "0.5rem",
        }}
      >
        {icon}
      </div>
      <div>
        <span
          style={{
            fontSize: "2.1rem",
            fontWeight: "600",
            color: "#303030",
          }}
        >
          {counter}
        </span>
        <Button
          color={"#C30532"}
          text={buttonText}
          setIsActive={setIsActive}
          isActiveNumber={10}
        />
      </div>
    </div>
  );
};

const Event = ({ image, title, date, time, currency, amount }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1.2rem",
        marginBottom: "1.5rem",
      }}
    >
      <div>
        <img
          style={{
            width: "4rem",
            height: "4rem",
            borderRadius: "2px",
          }}
          src={image}
          alt="Team"
        />
      </div>
      <div>
        <h5>{title}</h5>
        <p
          style={{
            fontSize: "1.1rem",
            marginTop: "0.3rem",
          }}
        >{`${date}|${time}|${currency}${amount}`}</p>
      </div>
    </div>
  );
};

const Button = ({
  color,
  text,
  setIsActive,
  isActiveNumber,
  setMentorReviews,
}) => {
  return (
    <button
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
      }}
      onClick={() => {
        text === "See all notifications"
          ? setMentorReviews(true)
          : setIsActive(isActiveNumber);
      }}
    >
      <span
        style={{
          color: color,
        }}
      >
        {text}
      </span>
      <span
        style={{
          marginTop: "0.2rem",
        }}
      >
        <svg
          width="6"
          height="11"
          viewBox="0 0 8 13"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.75 1.25L6.97238 6.47238L1.75 11.6948"
            stroke={color}
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
    </button>
  );
};

const MemberInformation = ({
  currentMember,
  setConfirmBox,
  setConfirmBox2,
  setIsActive,
  financeBudget,
}) => {
  let firstLetter = currentMember?.fullName?.charAt(0);
  let memberPicture;

  if (currentMember?.picture?.includes("images")) {
    memberPicture = (
      <div
        style={{
          width: "58%",
          marginBottom: "1.6rem",
        }}
      >
        <img
          style={{
            width: "100%",
            height: "9.4rem",
            borderRadius: "50%",
            objectFit: "cover",
          }}
          src={currentMember.picture}
          alt="User"
        />
      </div>
    );
  } else {
    memberPicture = (
      <div
        style={{
          background: "#c30532",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          borderRadius: "50%",
          height: "9rem",
          width: "9rem",
          marginBottom: "1.6rem",
        }}
      >
        <p
          style={{
            color: "#ffffff",
            fontSize: "4rem",
          }}
        >
          {firstLetter}
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        width: "70rem",
        height: "35rem",
        borderRadius: "12px",
        background: "#ffffff",
        overflow: "auto",
        left: "32rem",
        top: "15rem",
        pointerEvents: "all",
        zIndex: 999,
      }}
      className="member-info"
    >
      <div
        style={{
          width: "20rem",
          borderRight: "1px solid #E4E4E4",
          padding: "2rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {memberPicture}
        <div>
          <h3
            style={{
              fontSize: "1.75rem",
              textAlign: "center",
            }}
          >
            {currentMember.fullName}
          </h3>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <p
              style={{
                margin: "0.5rem 0",
              }}
            >
              Total earnings
            </p>
            <p>
              <span>
                {currentMember?.currency ? currentMember.currency : ""}
              </span>
              <span
                style={{
                  fontWeight: "500",
                  fontSize: "1.6rem",
                  color: "#c30532",
                }}
              >
                {currentMember?.balance ? currentMember.balance : "Nil"}
              </span>
            </p>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.7rem",
              margin: "1rem 0 2rem",
            }}
          >
            <h5>Suspend</h5> <ToggleSwitch member={currentMember} />
          </div>
          {/* <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.7rem",
              margin: "1rem 0 2rem",
            }}
          >
            <h5>Make Admin</h5>{" "}
            <MakeAdminToggleSwitch
              member={currentMember}
              financeBudget={financeBudget}
            />
          </div> */}
          <button
            style={{
              background: "none",
              border: "none",
              padding: "0",
              display: "flex",
              alignItems: "center",
              gap: "0.7rem",
            }}
            onClick={() => setIsActive(7)}
          >
            <svg
              width="15"
              height="13"
              viewBox="0 0 18 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.0625 6.375C8.0625 6.18958 8.11748 6.00832 8.2205 5.85415C8.32351 5.69998 8.46993 5.57982 8.64123 5.50886C8.81254 5.43791 9.00104 5.41934 9.1829 5.45551C9.36475 5.49169 9.5318 5.58098 9.66291 5.71209C9.79402 5.8432 9.88331 6.01025 9.91949 6.1921C9.95566 6.37396 9.93709 6.56246 9.86614 6.73377C9.79518 6.90507 9.67502 7.05149 9.52085 7.1545C9.36668 7.25752 9.18542 7.3125 9 7.3125C8.75136 7.3125 8.5129 7.21373 8.33709 7.03791C8.16127 6.8621 8.0625 6.62364 8.0625 6.375ZM12.4375 7.3125C12.6229 7.3125 12.8042 7.25752 12.9583 7.1545C13.1125 7.05149 13.2327 6.90507 13.3036 6.73377C13.3746 6.56246 13.3932 6.37396 13.357 6.1921C13.3208 6.01025 13.2315 5.8432 13.1004 5.71209C12.9693 5.58098 12.8023 5.49169 12.6204 5.45551C12.4385 5.41934 12.25 5.43791 12.0787 5.50886C11.9074 5.57982 11.761 5.69998 11.658 5.85415C11.555 6.00832 11.5 6.18958 11.5 6.375C11.5 6.62364 11.5988 6.8621 11.7746 7.03791C11.9504 7.21373 12.1889 7.3125 12.4375 7.3125ZM17.125 1.375V11.375C17.125 11.7065 16.9933 12.0245 16.7589 12.2589C16.5245 12.4933 16.2065 12.625 15.875 12.625H11.2289L10.0695 14.5227C9.95793 14.707 9.80058 14.8593 9.61275 14.9649C9.42492 15.0705 9.21298 15.1257 8.9975 15.1253C8.78203 15.1248 8.57034 15.0686 8.38297 14.9622C8.1956 14.8558 8.03891 14.7028 7.92812 14.518L6.77109 12.625H2.125C1.79348 12.625 1.47554 12.4933 1.24112 12.2589C1.0067 12.0245 0.875 11.7065 0.875 11.375V1.375C0.875 1.04348 1.0067 0.725537 1.24112 0.491116C1.47554 0.256696 1.79348 0.125 2.125 0.125H15.875C16.2065 0.125 16.5245 0.256696 16.7589 0.491116C16.9933 0.725537 17.125 1.04348 17.125 1.375ZM15.875 1.375H2.125V11.375H6.77109C6.98628 11.3756 7.19772 11.4314 7.38514 11.5371C7.57255 11.6429 7.72966 11.795 7.84141 11.9789L9 13.875L10.1578 11.975C10.27 11.7917 10.4275 11.6402 10.615 11.5351C10.8026 11.4301 11.0139 11.3749 11.2289 11.375H15.875V1.375ZM5.5625 7.3125C5.74792 7.3125 5.92918 7.25752 6.08335 7.1545C6.23752 7.05149 6.35768 6.90507 6.42864 6.73377C6.49959 6.56246 6.51816 6.37396 6.48199 6.1921C6.44581 6.01025 6.35652 5.8432 6.22541 5.71209C6.0943 5.58098 5.92725 5.49169 5.7454 5.45551C5.56354 5.41934 5.37504 5.43791 5.20373 5.50886C5.03243 5.57982 4.88601 5.69998 4.783 5.85415C4.67998 6.00832 4.625 6.18958 4.625 6.375C4.625 6.62364 4.72377 6.8621 4.89959 7.03791C5.0754 7.21373 5.31386 7.3125 5.5625 7.3125Z"
                fill="#009B81"
              />
            </svg>
            <span
              style={{
                color: "#009B81",
                textTransform: "none",
                fontSize: "1.1rem",
                letterSpacing: "0",
              }}
            >
              Send user a message
            </span>
          </button>
        </div>
      </div>
      <div
        style={{
          flex: "1",
          padding: "1.5rem 1.8rem 1.5rem 1rem",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <button
            style={{
              border: "none",
              background: "none",
              padding: "0",
            }}
            onClick={() => {
              setConfirmBox2(false);
              setConfirmBox(true);
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6 6L18.7742 18.7742"
                stroke="#14142B"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M6 18.7734L18.7742 5.99924"
                stroke="#14142B"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
          }}
        >
          <p>
            <span>Registration date:</span>
            <span
              style={{
                marginLeft: "0.7rem",
              }}
            >
              {currentMember?.created_at ? currentMember.created_at : "Nil"}
            </span>
          </p>
          <p>
            <span>Subscription plan:</span>
            <span
              style={{
                marginLeft: "0.7rem",
              }}
            >
              {currentMember?.plan ? currentMember.plan : "Nil"}
            </span>
          </p>
          <p>
            <span>Email:</span>
            <span
              style={{
                marginLeft: "0.7rem",
              }}
            >
              {currentMember?.email ? currentMember.email : "Nil"}
            </span>
          </p>
          <p>
            <span>Phone number:</span>
            <span
              style={{
                marginLeft: "0.7rem",
              }}
            >
              {currentMember?.phone ? currentMember.phone : "Nil"}
            </span>
          </p>
          <p>
            <span>Mentorship Sessions:</span>
            <span
              style={{
                marginLeft: "0.7rem",
              }}
            >
              {currentMember?.mentorshipSession
                ? currentMember.mentorshipSession.length
                : 0}
            </span>
          </p>
          <p>
            <span
              style={{
                fontWeight: "700",
              }}
            >
              Bio
            </span>
            <span
              style={{
                marginTop: "1rem",
                display: "block",
                fontWeight: "400",
              }}
            >
              {currentMember?.aboutMe ? currentMember.aboutMe : "Nil"}
            </span>
          </p>
          <div >
            <div>
              <p>
                <span
                  style={{
                    fontWeight: "700",
                  }}
                >
                  Role
                </span>
                <span
                  style={{
                    marginTop: "1rem",
                    display: "block",
                    fontWeight: "400",
                  }}
                >
                  {currentMember?.role ? currentMember.role.charAt(0).toUpperCase() + currentMember.role.slice(1) : "Nil"}
                </span>
              </p>
            </div>
            <div>
              {/* place the button here */}
              <SwitchRoleModal adminDetails={currentMember} onError={'setErrorMessage'} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

//Just uncomment the code below and use the Histigram library for real data to be displayed

// const Finance = ({ adminDetails }) => {
//   const [selectedYear, setSelectedYear] = useState("All");
//   const [adminFinanceData, setAdminFinanceData] = useState(null);
//   const [financeCurrency, setFinanceCurrency] = useState(null);

//   const totalRevenue = adminFinanceData?.revenue;
//   const moneyDisbursed = adminFinanceData?.Expense;
//   const currentBalance = totalRevenue - moneyDisbursed;

//   // Options for the dropdown
//   const years = [2024, 2023, 2022];

//   const handleDropdownChange = (e) => {
//     setSelectedYear(e.target.value);
//   };

//   useEffect(() => {
//     const storedAdminId = Number(localStorage.getItem("adminId"));
//     const idToUse = adminDetails ? adminDetails.id : storedAdminId;
//     const fetchFinanceData = async () => {
//       try {
//         const response = await axios.get(
//           "https://9jadelivery.com/femaletechMobile/public/api/adminFinance",
//           {
//             params: {
//               id: idToUse,
//               year: selectedYear,
//             },
//           }
//         );
//         if (response.status === 200) {
//           setAdminFinanceData(response.data);
//           setFinanceCurrency(response.data.currency);
//         }
//       } catch (err) {
//         console.error("Error fetching finance budget:", err);
//       }
//     };
//     fetchFinanceData();
//   }, [adminDetails, selectedYear, setAdminFinanceData]);

//   return (
//     <div
//       style={{
//         display: "flex",
//         gap: "2rem",
//         marginTop: "2rem",
//         fontFamily: "Lato, sans-serif",
//       }}
//       className="finance"
//     >
//       <div>
//         <div>
//           <h5 style={{ color: "#C30532" }}>Amount summary</h5>
//           <select value={selectedYear} onChange={handleDropdownChange}>
//             <option value="All">All</option>
//             {years.map((year) => (
//               <option key={year} value={year}>
//                 {year}
//               </option>
//             ))}
//           </select>
//         </div>
//         <div style={{ marginTop: "1.3rem" }}>
//           <p
//             style={{
//               color: "#C30532",
//               fontSize: "2rem",
//               fontWeight: "700",
//               marginBottom: "0",
//             }}
//           >
//             {financeCurrency + currentBalance.toFixed(0)}
//           </p>
//           <p style={{ color: "#322004", fontWeight: "400", fontSize: "1rem" }}>
//             Current Balance
//           </p>
//         </div>
//         <div style={{ marginTop: "1.3rem" }}>
//           <p style={{ color: "#C30532", fontSize: "2rem", marginBottom: "0" }}>
//             {financeCurrency + moneyDisbursed?.toFixed(0)}
//           </p>
//           <p style={{ color: "#322004", fontWeight: "400", fontSize: "1rem" }}>
//             Total Money disbursed to Users
//           </p>
//         </div>
//         <div style={{ marginTop: "1.3rem" }}>
//           <p style={{ color: "#C30532", fontSize: "2rem", marginBottom: "0" }}>
//             {financeCurrency + totalRevenue?.toFixed(0)}
//           </p>
//           <p style={{ color: "#322004", fontWeight: "400", fontSize: "1rem" }}>
//             Total Money Revenue
//           </p>
//         </div>
//       </div>
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           backgroundColor: "#C30532",
//           width: "75%",
//           color: "#ffffff",
//           fontSize: "3rem",
//           borderRadius: "6px",
//         }}
//       >
//         <p>Histogram</p>
//       </div>
//       {/* <Histogram />  */}
//     </div>
//   );
// };

//Just remove/comment-out the code below for real data to be displayed

const Finance = ({ adminDetails }) => {
  const [selectedYear, setSelectedYear] = useState("All");

  const financeDataString = localStorage.getItem("financeData");
  const storedFinanceData = JSON.parse(financeDataString);

  const totalRevenue = storedFinanceData?.revenue;
  const moneyDisbursed = storedFinanceData?.Expense;
  const currentBalance = totalRevenue - moneyDisbursed;

  // Options for the dropdown
  const years = [2024, 2023, 2022];

  const handleDropdownChange = (e) => {
    setSelectedYear(e.target.value);
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "2rem",
        marginTop: "2rem",
        fontFamily: "Lato, sans-serif",
      }}
      className="finance"
    >
      <div>
        <div>
          <h5 style={{ color: "#C30532" }}>Amount summary</h5>
          <select value={selectedYear} onChange={handleDropdownChange}>
            <option value="All">All</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
        <div style={{ marginTop: "1.3rem" }}>
          <p
            style={{
              color: "#C30532",
              fontSize: "2rem",
              fontWeight: "700",
              marginBottom: "0",
            }}
          >
            {`£${currentBalance?.toFixed(0)}`}
          </p>
          <p style={{ color: "#322004", fontWeight: "400", fontSize: "1rem" }}>
            Current Balance
          </p>
        </div>
        <div style={{ marginTop: "1.3rem" }}>
          <p style={{ color: "#C30532", fontSize: "2rem", marginBottom: "0" }}>
            {`£${moneyDisbursed?.toFixed(0)}`}
          </p>
          <p style={{ color: "#322004", fontWeight: "400", fontSize: "1rem" }}>
            Total Money disbursed to Users
          </p>
        </div>
        <div style={{ marginTop: "1.3rem" }}>
          <p style={{ color: "#C30532", fontSize: "2rem", marginBottom: "0" }}>
            {`£${totalRevenue?.toFixed(0)}`}
          </p>
          <p style={{ color: "#322004", fontWeight: "400", fontSize: "1rem" }}>
            Total Money Revenue
          </p>
        </div>
      </div>
      {/* <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#C30532",
          width: "75%",
          color: "#ffffff",
          fontSize: "3rem",
          borderRadius: "6px",
        }}
      >
        <p>Histogram</p>
      </div> */}
      <Histogram />
    </div>
  );
};

// const MakeAdminToggleSwitch = ({ member, financeBudget }) => {
//   const adminEmail = localStorage.getItem("adminEmail");
//   const [isOn, setIsOn] = useState(false);
//   const [toggleIsLoading, setToggleIsLoading] = useState(false);

//   useEffect(() => {
//     const fetchFinanceBudget = async () => {
//       try {
//         const response = await axios.get(
//           "https://9jadelivery.com/femaletechMobile/public/api/adminFinance",
//           {
//             params: {
//               id: member.id,
//               year: 2024,
//             },
//           }
//         );
//         if (response.status === 200) {
//           setIsOn(true);
//         } else {
//           setIsOn(false);
//         }
//       } catch (err) {
//         console.error("Error fetching finance budget:", err);
//       }
//     };

//     fetchFinanceBudget();
//   }, []);

//   const handleMakeAdmin = async () => {
//     try {
//       setToggleIsLoading(true);
//       const response = await axios.post(
//         "https://9jadelivery.com/femaletechMobile/public/api/adminOnboardAdmin",
//         {
//           adminEmail: adminEmail,
//           email: member.email,
//           canOnboardAdmin: true,
//           fullName: member.fullName,
//         }
//       );

//       if (response.data && response.data.code === 200) {
//         setIsOn(!isOn);
//         setToggleIsLoading(false);
//       } else {
//         console.log("Failed to make user an admin: ", response.data);
//         setToggleIsLoading(false);
//       }
//     } catch (error) {
//       console.log(error.message);
//       setToggleIsLoading(false);
//     }
//   };

//   const handleRemoveAdmin = async () => {
//     try {
//       setToggleIsLoading(true);
//       const response = await axios.post(
//         "https://9jadelivery.com/femaletechMobile/public/api/adminOnboardAdmin",
//         {
//           adminEmail: adminEmail,
//           email: member.email,
//           canRemoveAdmin: true,
//         }
//       );

//       if (response.data && response.data.code === 200) {
//         setIsOn(!isOn);
//         setToggleIsLoading(false);
//       } else {
//         console.log("Failed to make user an admin: ", response.data);
//         setToggleIsLoading(false);
//       }
//     } catch (error) {
//       console.log(error.message);
//       setToggleIsLoading(false);
//     }
//   };

//   return (
//     <div
//       className="toggle-switch"
//       onClick={() =>
//         !toggleIsLoading && isOn ? handleRemoveAdmin() : handleMakeAdmin()
//       }
//       style={{ cursor: toggleIsLoading ? "not-allowed" : "pointer" }}
//     >
//       <div className={`slider ${isOn ? "suspend-member" : ""}`} />
//     </div>
//   );
// };

export default DashboardAnalytics;
