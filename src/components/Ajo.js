import React, { useState } from "react";
import axios from "axios";
import { ErrorMessage, Loader } from "./AdminStructure1";
import ClubPlaceholder from "../assets/images/resource.png";

export const Ajo = ({
  allMentorInfo,
  setAllMentorInfo,
  apiData,
  isLoading,
  setIsLoading,
  errorMessage,
  confirmBox,
  setConfirmBox,
}) => {
  const [selectedClubId, setSelectedClubId] = useState(null);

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
              <AjoItem
                ajoPending={item}
                key={index}
                allMentorInfo={allMentorInfo}
                setAllMentorInfo={setAllMentorInfo}
                selectedClubId={selectedClubId}
                setSelectedClubId={setSelectedClubId}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
                confirmBox={confirmBox}
                setConfirmBox={setConfirmBox}
              />
            ))}
        </ul>
      )}
    </>
  );
};

const AjoItem = ({
  ajoPending,
  allMentorInfo,
  setAllMentorInfo,
  selectedClubId,
  setSelectedClubId,
  onClubRequests,
  isLoading,
  confirmBox,
  setIsLoading,
  setConfirmBox,
}) => {
  const handleLearnMoreClick = () => {
    setSelectedClubId(ajoPending.id);
    setAllMentorInfo(true);
  };

  const dateString = ajoPending.startDate;
  const date = new Date(dateString);

  const options = { year: "numeric", month: "long", day: "numeric" };

  // Convert to the desired format
  const formattedDate = date.toLocaleDateString("en-US", options);

  const groupLeader = ajoPending.payoutRound?.find(
    (item) => item.group_leader === true
  );

  return (
    <>
      <li
        style={{
          width: "30rem",
          height: "22rem",
          cursor: "pointer",
          display: "block",
          padding: "1.2rem 0.7rem",
        }}
        onClick={handleLearnMoreClick}
      >
        <div
          style={{
            background: "#C3053233",
            borderRadius: "4px",
            padding: "0.3rem 0.5rem",
            position: "static",
            width: `${ajoPending.groupType === "Public" ? "4.8rem" : "5.3rem"}`,
          }}
        >
          <svg
            width="13"
            height="16"
            viewBox="0 0 10 13"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.9375 7.4375C5.9375 7.74425 5.79013 8.0165 5.5625 8.1875V9.5C5.5625 9.64918 5.50324 9.79226 5.39775 9.89775C5.29226 10.0032 5.14918 10.0625 5 10.0625C4.85082 10.0625 4.70774 10.0032 4.60225 9.89775C4.49676 9.79226 4.4375 9.64918 4.4375 9.5V8.1875C4.30966 8.09162 4.20845 7.96465 4.14348 7.81865C4.07851 7.67265 4.05194 7.51246 4.06629 7.35331C4.08064 7.19415 4.13544 7.0413 4.22547 6.90928C4.31551 6.77726 4.43781 6.67044 4.58074 6.59897C4.72367 6.52751 4.8825 6.49376 5.04214 6.50095C5.20178 6.50813 5.35694 6.556 5.49287 6.64001C5.62881 6.72403 5.74101 6.8414 5.81883 6.98097C5.89665 7.12055 5.9375 7.2777 5.9375 7.4375Z"
              fill="#C30532"
            />
            <path
              d="M2.75 3.125C2.75 2.52826 2.98705 1.95597 3.40901 1.53401C3.83097 1.11205 4.40326 0.875 5 0.875C5.59674 0.875 6.16903 1.11205 6.59099 1.53401C7.01295 1.95597 7.25 2.52826 7.25 3.125V4.25H8C8.39782 4.25 8.77936 4.40804 9.06066 4.68934C9.34196 4.97064 9.5 5.35218 9.5 5.75V10.625C9.5 11.0228 9.34196 11.4044 9.06066 11.6857C8.77936 11.967 8.39782 12.125 8 12.125H2C1.60218 12.125 1.22064 11.967 0.93934 11.6857C0.658035 11.4044 0.5 11.0228 0.5 10.625V5.75C0.5 5.35218 0.658035 4.97064 0.93934 4.68934C1.22064 4.40804 1.60218 4.25 2 4.25H2.75V3.125ZM6.3125 3.125C6.3125 2.7769 6.17422 2.44306 5.92808 2.19692C5.68194 1.95078 5.3481 1.8125 5 1.8125C4.6519 1.8125 4.31806 1.95078 4.07192 2.19692C3.82578 2.44306 3.6875 2.7769 3.6875 3.125V4.25H6.3125V3.125ZM2 5C1.80109 5 1.61032 5.07902 1.46967 5.21967C1.32902 5.36032 1.25 5.55109 1.25 5.75V10.625C1.25 10.8239 1.32902 11.0147 1.46967 11.1553C1.61032 11.296 1.80109 11.375 2 11.375H8C8.19891 11.375 8.38968 11.296 8.53033 11.1553C8.67098 11.0147 8.75 10.8239 8.75 10.625V5.75C8.75 5.55109 8.67098 5.36032 8.53033 5.21967C8.38968 5.07902 8.19891 5 8 5H2Z"
              fill="#C30532"
            />
          </svg>
          <p
            style={{
              marginBottom: "0",
              marginLeft: "0.3rem",
              color: "#C30532",
              fontSize: "1rem",
            }}
          >
            {ajoPending.groupType}
          </p>
        </div>
        <div
          style={{
            marginTop: "1rem",
            marginBottom: "0.7rem",
          }}
        >
          <p
            style={{
              fontWeight: "600",
              fontSize: "1.4rem",
              color: "#212529",
            }}
          >
            Elite saving group
          </p>
          <p
            style={{
              fontSize: "1rem",
              color: "#828282",
            }}
          >
            {`Duration: ${ajoPending.duration} month`}
            <span
              style={{
                margin: "0 0.7rem",
                color: "#828282",
              }}
            >
              Occurence: {ajoPending.regularPayInOccurence}
            </span>
            Pay out fee: 4%
          </p>
        </div>
        <div
          style={{
            borderTop: "1px solid #ADB5BD66",
            borderBottom: "1px solid #ADB5BD66",
            padding: "1rem 0.8rem",
            display: "flex",
            gap: "1rem",
          }}
        >
          <p
            style={{
              color: "#ADB5BD",
              display: "flex",
              alignItems: "center",
            }}
          >
            Pay in:
            <span
              style={{
                margin: "0 0.3rem",
              }}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1 5.46777V9.46777C1 11.3531 1 12.2964 1.586 12.8818C2.17133 13.4678 3.11467 13.4678 5 13.4678H9C10.8853 13.4678 11.8287 13.4678 12.414 12.8818C13 12.2964 13 11.3531 13 9.46777V5.46777C13 3.58244 13 2.63911 12.414 2.05377C11.8287 1.46777 10.8853 1.46777 9 1.46777H5"
                  stroke="#C30532"
                  stroke-linecap="round"
                />
                <mask id="path-2-inside-1_9995_41245" fill="white">
                  <path d="M9.00034 9.46787V9.8012H9.33367V9.46787H9.00034ZM3.90301 3.89854C3.87201 3.86754 3.83522 3.84296 3.79473 3.82619C3.75424 3.80941 3.71084 3.80078 3.66701 3.80078C3.62318 3.80078 3.57978 3.80941 3.53928 3.82619C3.49879 3.84296 3.462 3.86754 3.43101 3.89854C3.40001 3.92953 3.37543 3.96632 3.35866 4.00681C3.34188 4.04731 3.33325 4.09071 3.33325 4.13454C3.33325 4.17837 3.34188 4.22177 3.35866 4.26226C3.37543 4.30275 3.40001 4.33954 3.43101 4.37054L3.90301 3.89854ZM8.66701 4.8012V9.46787H9.33367V4.8012H8.66701ZM9.00034 9.13454H4.33367V9.8012H9.00034V9.13454ZM9.23634 9.23187L3.90301 3.89854L3.43101 4.37054L8.76434 9.70387L9.23634 9.23187Z" />
                </mask>
                <path
                  d="M9.00034 9.46787V9.8012H9.33367V9.46787H9.00034ZM3.90301 3.89854C3.87201 3.86754 3.83522 3.84296 3.79473 3.82619C3.75424 3.80941 3.71084 3.80078 3.66701 3.80078C3.62318 3.80078 3.57978 3.80941 3.53928 3.82619C3.49879 3.84296 3.462 3.86754 3.43101 3.89854C3.40001 3.92953 3.37543 3.96632 3.35866 4.00681C3.34188 4.04731 3.33325 4.09071 3.33325 4.13454C3.33325 4.17837 3.34188 4.22177 3.35866 4.26226C3.37543 4.30275 3.40001 4.33954 3.43101 4.37054L3.90301 3.89854ZM8.66701 4.8012V9.46787H9.33367V4.8012H8.66701ZM9.00034 9.13454H4.33367V9.8012H9.00034V9.13454ZM9.23634 9.23187L3.90301 3.89854L3.43101 4.37054L8.76434 9.70387L9.23634 9.23187Z"
                  fill="black"
                />
                <path
                  d="M3.78456 4.72409L4.25656 4.25209L3.54945 3.54498L3.07745 4.01698L3.78456 4.72409ZM9.00034 9.46787V8.46787H8.00034V9.46787H9.00034ZM9.33367 9.8012V10.8012H10.3337V9.8012H9.33367ZM3.90301 3.89854L3.1959 4.60564H3.1959L3.90301 3.89854ZM3.66701 3.80078L3.66701 2.80078L3.66701 3.80078ZM3.33325 4.13454H4.33325H3.33325ZM3.43101 4.37054L4.13811 3.66343V3.66343L3.43101 4.37054ZM8.66701 4.8012V3.8012H7.66701V4.8012H8.66701ZM8.66701 9.46787H7.66701V10.4679H8.66701V9.46787ZM9.33367 4.8012H10.3337V3.8012H9.33367V4.8012ZM9.00034 9.13454H10.0003V8.13454H9.00034V9.13454ZM4.33367 9.13454V8.13454H3.33367V9.13454H4.33367ZM4.33367 9.8012H3.33367V10.8012H4.33367V9.8012ZM9.23634 9.23187L9.94345 9.93898L10.6506 9.23187L9.94345 8.52476L9.23634 9.23187ZM8.76434 9.70387L8.05723 10.411L8.76434 11.1181L9.47145 10.411L8.76434 9.70387ZM8.00034 9.46787V9.8012H10.0003V9.46787H8.00034ZM9.00034 10.8012H9.33367V8.8012H9.00034V10.8012ZM10.3337 9.8012V9.46787H8.33367V9.8012H10.3337ZM9.33367 8.46787H9.00034V10.4679H9.33367V8.46787ZM4.61011 3.19143C4.48626 3.06758 4.33923 2.96934 4.17741 2.90231L3.41205 4.75007C3.33121 4.71658 3.25777 4.66751 3.1959 4.60564L4.61011 3.19143ZM4.17741 2.90231C4.01559 2.83528 3.84216 2.80078 3.66701 2.80078L3.66701 4.80078C3.57951 4.80078 3.49288 4.78355 3.41205 4.75007L4.17741 2.90231ZM3.66701 2.80078C3.49186 2.80078 3.31842 2.83528 3.1566 2.90231L3.92197 4.75007C3.84113 4.78355 3.7545 4.80078 3.66701 4.80078L3.66701 2.80078ZM3.1566 2.90231C2.99478 2.96934 2.84775 3.06758 2.7239 3.19143L4.13811 4.60564C4.07625 4.66751 4.0028 4.71658 3.92197 4.75007L3.1566 2.90231ZM2.7239 3.19143C2.60005 3.31528 2.50181 3.46231 2.43478 3.62413L4.28254 4.3895C4.24905 4.47033 4.19998 4.54378 4.13811 4.60564L2.7239 3.19143ZM2.43478 3.62413C2.36775 3.78595 2.33325 3.95938 2.33325 4.13454L4.33325 4.13454C4.33325 4.22203 4.31602 4.30866 4.28254 4.3895L2.43478 3.62413ZM2.33325 4.13454C2.33325 4.30969 2.36775 4.48312 2.43478 4.64494L4.28254 3.87957C4.31602 3.96041 4.33325 4.04704 4.33325 4.13454L2.33325 4.13454ZM2.43478 4.64494C2.50181 4.80676 2.60005 4.95379 2.7239 5.07764L4.13811 3.66343C4.19998 3.72529 4.24905 3.79874 4.28254 3.87957L2.43478 4.64494ZM7.66701 4.8012V9.46787H9.66701V4.8012H7.66701ZM8.66701 10.4679H9.33367V8.46787H8.66701V10.4679ZM10.3337 9.46787V4.8012H8.33367V9.46787H10.3337ZM9.33367 3.8012H8.66701V5.8012H9.33367V3.8012ZM9.00034 8.13454H4.33367V10.1345H9.00034V8.13454ZM3.33367 9.13454V9.8012H5.33367V9.13454H3.33367ZM4.33367 10.8012H9.00034V8.8012H4.33367V10.8012ZM10.0003 9.8012V9.13454H8.00034V9.8012H10.0003ZM9.94345 8.52476L4.61011 3.19143L3.1959 4.60564L8.52923 9.93898L9.94345 8.52476ZM2.7239 5.07764L8.05723 10.411L9.47145 8.99676L4.13811 3.66343L2.7239 5.07764ZM9.47145 10.411L9.94345 9.93898L8.52923 8.52476L8.05723 8.99676L9.47145 10.411Z"
                  fill="#C30532"
                  mask="url(#path-2-inside-1_9995_41245)"
                />
              </svg>
            </span>
            <span
              style={{
                fontSize: "1.3rem",
                color: "#495057",
                fontWeight: "400",
              }}
            >
              {ajoPending.currency}
              {ajoPending.regularPayInAmount}
            </span>
          </p>
          <p
            style={{
              color: "#ADB5BD",
              display: "flex",
              alignItems: "center",
            }}
          >
            Pay out:
            <span
              style={{
                margin: "0 0.3rem",
              }}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13 5.46777V9.46777C13 11.3531 13 12.2964 12.414 12.8818C11.8287 13.4678 10.8853 13.4678 9 13.4678H5C3.11467 13.4678 2.17133 13.4678 1.586 12.8818C0.999999 12.2964 1 11.3531 1 9.46777V5.46777C1 3.58244 0.999999 2.63911 1.586 2.05377C2.17133 1.46777 3.11467 1.46777 5 1.46777H9"
                  stroke="#C30532"
                  stroke-linecap="round"
                />
                <mask id="path-2-inside-1_9995_41252" fill="white">
                  <path d="M9.94845 4.46355L9.94492 4.13023L10.2782 4.1267L10.2818 4.46001L9.94845 4.46355ZM4.91048 10.0866C4.87982 10.118 4.84329 10.1429 4.80298 10.1601C4.76267 10.1773 4.71936 10.1864 4.67553 10.1869C4.63171 10.1874 4.58822 10.1792 4.54755 10.1628C4.50688 10.1465 4.46983 10.1223 4.43851 10.0916C4.40719 10.061 4.38222 10.0245 4.36502 9.98414C4.34781 9.94383 4.33872 9.90052 4.33826 9.85669C4.33779 9.81287 4.34596 9.76938 4.36231 9.72871C4.37865 9.68804 4.40284 9.65099 4.4335 9.61967L4.91048 10.0866ZM9.66464 9.13349L9.61514 4.46708L10.2818 4.46001L10.3313 9.12642L9.66464 9.13349ZM9.95199 4.79686L5.28558 4.84636L5.27851 4.17973L9.94492 4.13023L9.95199 4.79686ZM10.1869 4.69703L4.91048 10.0866L4.4335 9.61967L9.70996 4.23006L10.1869 4.69703Z" />
                </mask>
                <path
                  d="M9.94845 4.46355L9.94492 4.13023L10.2782 4.1267L10.2818 4.46001L9.94845 4.46355ZM4.91048 10.0866C4.87982 10.118 4.84329 10.1429 4.80298 10.1601C4.76267 10.1773 4.71936 10.1864 4.67553 10.1869C4.63171 10.1874 4.58822 10.1792 4.54755 10.1628C4.50688 10.1465 4.46983 10.1223 4.43851 10.0916C4.40719 10.061 4.38222 10.0245 4.36502 9.98414C4.34781 9.94383 4.33872 9.90052 4.33826 9.85669C4.33779 9.81287 4.34596 9.76938 4.36231 9.72871C4.37865 9.68804 4.40284 9.65099 4.4335 9.61967L4.91048 10.0866ZM9.66464 9.13349L9.61514 4.46708L10.2818 4.46001L10.3313 9.12642L9.66464 9.13349ZM9.95199 4.79686L5.28558 4.84636L5.27851 4.17973L9.94492 4.13023L9.95199 4.79686ZM10.1869 4.69703L4.91048 10.0866L4.4335 9.61967L9.70996 4.23006L10.1869 4.69703Z"
                  fill="black"
                />
                <path
                  d="M4.78329 9.26239L5.26027 9.72935L4.5607 10.4439L4.08372 9.97695L4.78329 9.26239ZM9.94845 4.46355L9.95906 5.46349L8.95912 5.4741L8.94851 4.47416L9.94845 4.46355ZM10.2782 4.1267L10.2676 3.12675L11.2676 3.11615L11.2782 4.11609L10.2782 4.1267ZM4.91048 10.0866L4.19591 9.38707L4.19591 9.38707L4.91048 10.0866ZM4.67553 10.1869L4.68614 11.1868L4.67553 10.1869ZM4.33826 9.85669L5.3382 9.84609L4.33826 9.85669ZM4.4335 9.61967L5.14807 10.3192L5.14807 10.3192L4.4335 9.61967ZM9.66464 9.13349L9.67525 10.1334L8.6753 10.144L8.6647 9.14409L9.66464 9.13349ZM9.61514 4.46708L8.61519 4.47769L8.60459 3.47775L9.60453 3.46714L9.61514 4.46708ZM10.3313 9.12642L11.3312 9.11581L11.3418 10.1158L10.3419 10.1264L10.3313 9.12642ZM9.95199 4.79686L10.9519 4.78626L10.9625 5.7862L9.9626 5.79681L9.95199 4.79686ZM5.28558 4.84636L5.29619 5.84631L4.29625 5.85691L4.28564 4.85697L5.28558 4.84636ZM5.27851 4.17973L4.27857 4.19034L4.26796 3.1904L5.26791 3.17979L5.27851 4.17973ZM10.1869 4.69703L10.8865 3.98246L11.6011 4.68203L10.9015 5.3966L10.1869 4.69703ZM9.70996 4.23006L8.9954 3.5305L9.69496 2.81593L10.4095 3.5155L9.70996 4.23006ZM8.94851 4.47416L8.94497 4.14084L10.9449 4.11963L10.9484 4.45294L8.94851 4.47416ZM9.93431 3.13029L10.2676 3.12675L10.2888 5.12664L9.95552 5.13018L9.93431 3.13029ZM11.2782 4.11609L11.2817 4.44941L9.28182 4.47062L9.27829 4.1373L11.2782 4.11609ZM10.2924 5.45996L9.95906 5.46349L9.93785 3.4636L10.2712 3.46007L10.2924 5.45996ZM5.62505 10.7862C5.50252 10.9114 5.35654 11.0112 5.19544 11.0799L4.41052 9.24036C4.33004 9.2747 4.25712 9.32455 4.19591 9.38707L5.62505 10.7862ZM5.19544 11.0799C5.03434 11.1486 4.86128 11.185 4.68614 11.1868L4.66493 9.18695C4.57744 9.18787 4.49099 9.20602 4.41052 9.24036L5.19544 11.0799ZM4.68614 11.1868C4.511 11.1887 4.33721 11.156 4.17469 11.0907L4.92041 9.23495C4.83923 9.20233 4.75241 9.18602 4.66493 9.18695L4.68614 11.1868ZM4.17469 11.0907C4.01216 11.0254 3.8641 10.9287 3.73894 10.8062L5.13808 9.37708C5.07556 9.31587 5.00159 9.26758 4.92041 9.23495L4.17469 11.0907ZM3.73894 10.8062C3.61379 10.6837 3.51399 10.5377 3.44525 10.3766L5.28478 9.59168C5.25045 9.5112 5.20059 9.43828 5.13808 9.37708L3.73894 10.8062ZM3.44525 10.3766C3.37651 10.2155 3.34017 10.0424 3.33831 9.8673L5.3382 9.84609C5.33727 9.7586 5.31912 9.67215 5.28478 9.59168L3.44525 10.3766ZM3.33831 9.8673C3.33645 9.69216 3.36911 9.51837 3.43442 9.35585L5.29019 10.1016C5.32282 10.0204 5.33913 9.93357 5.3382 9.84609L3.33831 9.8673ZM3.43442 9.35585C3.49973 9.19333 3.59641 9.04526 3.71893 8.9201L5.14807 10.3192C5.20928 10.2567 5.25757 10.1828 5.29019 10.1016L3.43442 9.35585ZM8.6647 9.14409L8.61519 4.47769L10.6151 4.45648L10.6646 9.12288L8.6647 9.14409ZM9.60453 3.46714L10.2712 3.46007L10.2924 5.45996L9.62575 5.46703L9.60453 3.46714ZM11.2817 4.44941L11.3312 9.11581L9.33132 9.13702L9.28182 4.47062L11.2817 4.44941ZM10.3419 10.1264L9.67525 10.1334L9.65403 8.13354L10.3207 8.12647L10.3419 10.1264ZM9.9626 5.79681L5.29619 5.84631L5.27498 3.84642L9.94138 3.79692L9.9626 5.79681ZM4.28564 4.85697L4.27857 4.19034L6.27846 4.16913L6.28553 4.83576L4.28564 4.85697ZM5.26791 3.17979L9.93431 3.13029L9.95552 5.13018L5.28912 5.17968L5.26791 3.17979ZM10.9449 4.11963L10.9519 4.78626L8.95204 4.80747L8.94497 4.14084L10.9449 4.11963ZM10.9015 5.3966L5.62505 10.7862L4.19591 9.38707L9.47238 3.99746L10.9015 5.3966ZM3.71893 8.9201L8.9954 3.5305L10.4245 4.92963L5.14807 10.3192L3.71893 8.9201ZM10.4095 3.5155L10.8865 3.98246L9.48738 5.4116L9.0104 4.94463L10.4095 3.5155Z"
                  fill="#C30532"
                  mask="url(#path-2-inside-1_9995_41252)"
                />
              </svg>
            </span>
            <span
              style={{
                fontSize: "1.3rem",
                color: "#495057",
                fontWeight: "400",
              }}
            >
              {ajoPending.currency}
              {ajoPending.payOutOccurrence}
            </span>
          </p>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "1rem",
            marginBottom: "1.6rem",
          }}
        >
          <p
            style={{
              fontSize: "1rem",
              color: "#495057",
            }}
          >
            Starting date:
          </p>
          <p
            style={{
              fontSize: "1.22rem",
              color: "#C30532",
              padding: "0.3rem 0.5rem",
              background: "#C3053233",
              borderRadius: "4px",
              padding: "0.3rem 0.5rem",
            }}
          >
            {formattedDate}
          </p>
        </div>
        {groupLeader ? (
          <>
            <div style={{ display: "flex" }}>
              <div
                style={{
                  width: "71% ",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <div style={{ width: "12%" }}>
                    <img
                      src={
                        groupLeader.member_picture.includes("images")
                          ? groupLeader.member_picture
                          : ClubPlaceholder
                      }
                      style={{ borderRadius: "100px" }}
                      alt="Applicant Cover"
                      className="mindfulness-cover"
                    />
                  </div>
                  <p>{groupLeader.member_name}</p>
                </div>
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
              >
                <p style={{ color: "#828282", fontSize: "1rem"}}>Group Leader</p>
                <svg
                  width="10"
                  height="6"
                  viewBox="0 0 12 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.5576 0.666992L4.25 7.98145L0.442383 4.16699L1.05762 3.55176L4.25 6.7373L10.9424 0.0517578L11.5576 0.666992Z"
                    fill="#828282"
                  />
                </svg>
              </div>
            </div>
            <div style={{ marginLeft: "1.2rem", marginTop: "-1.6rem" }}>
              {" "}
              <svg
                width="17"
                height="17"
                viewBox="0 0 21 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  width="20.7188"
                  height="20.7188"
                  rx="10.3594"
                  fill="#C30532"
                />
                <path
                  d="M10.9688 14.6247C11.7305 14.6247 12.378 14.3582 12.9114 13.8252C13.4448 13.2922 13.7113 12.6446 13.7109 11.8825C13.7105 11.1204 13.444 10.473 12.9114 9.94041C12.3788 9.40781 11.7313 9.14111 10.9688 9.1403C10.2062 9.13948 9.55886 9.40619 9.02667 9.94041C8.49448 10.4746 8.22778 11.122 8.22656 11.8825C8.22534 12.643 8.49205 13.2905 9.02667 13.8252C9.5613 14.3598 10.2087 14.6263 10.9688 14.6247ZM9.21009 9.03975C9.40509 8.91219 9.61289 8.80961 9.83348 8.73202C10.0545 8.65442 10.2818 8.59755 10.5154 8.56139L9.12844 5.81189H7.605L9.21009 9.03975ZM8.0602 13.9757C8.06711 13.9074 8.08295 13.8323 8.10773 13.7502C8.13211 13.6673 8.16786 13.58 8.21498 13.4882C8.0273 13.1847 7.89202 12.8571 7.80914 12.5053C7.72627 12.1535 7.70453 11.7913 7.74394 11.4188C7.74394 11.1141 7.79675 10.8248 7.90237 10.551C8.00759 10.2776 8.15384 10.0316 8.34113 9.81305C8.19609 9.83783 8.06853 9.88983 7.95844 9.96905C7.84834 10.0487 7.76973 10.1435 7.72261 10.2536C7.26964 10.3637 6.91661 10.6186 6.66352 11.0184C6.41042 11.4181 6.33303 11.861 6.43134 12.3468C6.43134 12.7998 6.58958 13.1845 6.90605 13.501C7.22252 13.8175 7.60723 13.9761 8.0602 13.9757ZM13.8773 13.9751C14.429 13.9426 14.8947 13.7265 15.2746 13.3267C15.654 12.9274 15.8438 12.446 15.8438 11.8825C15.8438 11.319 15.6538 10.8376 15.274 10.4383C14.8941 10.0389 14.4286 9.82259 13.8773 9.78928C13.8306 9.78928 13.7839 9.79131 13.7371 9.79537C13.69 9.79944 13.6429 9.80533 13.5958 9.81305C13.8233 10.0999 14.0008 10.4192 14.1284 10.771C14.2563 11.1228 14.3203 11.4933 14.3203 11.8825C14.3203 12.2717 14.2565 12.6422 14.129 12.994C14.001 13.3458 13.8235 13.6651 13.5964 13.9519C13.6431 13.96 13.6898 13.9659 13.7365 13.9696C13.7837 13.9737 13.8306 13.9751 13.8773 13.9751ZM10.9688 15.234C10.5783 15.234 10.2095 15.1737 9.86212 15.0531C9.51478 14.9324 9.19933 14.7587 8.91577 14.532C8.80852 14.5682 8.69558 14.5926 8.57695 14.6052C8.45833 14.6178 8.33645 14.6243 8.21133 14.6247C7.45895 14.6247 6.81647 14.3584 6.28387 13.8258C5.75128 13.2932 5.48478 12.6505 5.48438 11.8977C5.48438 11.1547 5.74377 10.5191 6.26255 9.99098C6.78133 9.46286 7.4098 9.19067 8.14795 9.17442C8.23408 9.17442 8.31614 9.18031 8.39414 9.19209C8.47214 9.20347 8.55014 9.21708 8.62814 9.23292L6.97003 5.91061C6.88391 5.74648 6.88959 5.58744 6.98709 5.43347C7.08419 5.27991 7.22617 5.20312 7.41305 5.20312H8.90906C9.09594 5.20312 9.26575 5.25228 9.4185 5.35059C9.57125 5.44891 9.6917 5.58013 9.77986 5.74425L10.9688 8.10863L12.157 5.74425C12.2452 5.58013 12.3656 5.44891 12.5184 5.35059C12.6711 5.25228 12.841 5.20312 13.0278 5.20312H14.5251C14.7119 5.20312 14.8541 5.27991 14.9516 5.43347C15.0487 5.58784 15.0542 5.74689 14.9681 5.91061L13.3362 9.19088C13.4065 9.17503 13.4788 9.16325 13.5531 9.15553C13.627 9.14741 13.7032 9.14334 13.7816 9.14334C14.5275 9.16244 15.1592 9.43605 15.6768 9.96417C16.1943 10.4923 16.4531 11.1317 16.4531 11.8825C16.4531 12.645 16.1868 13.2928 15.6542 13.8258C15.1216 14.3588 14.4739 14.6251 13.7109 14.6247C13.5883 14.6247 13.469 14.6182 13.3532 14.6052C13.2375 14.5922 13.1257 14.5678 13.0181 14.532C12.7349 14.751 12.4201 14.9227 12.0735 15.047C11.727 15.1713 11.3587 15.2336 10.9688 15.234ZM10.9688 12.5528L10.3161 13.0464C10.2629 13.0813 10.2137 13.0819 10.1686 13.0482C10.1235 13.0145 10.111 12.9698 10.1309 12.9142L10.3734 12.1012L9.73233 11.6387C9.67952 11.6038 9.66327 11.5591 9.68358 11.5047C9.70389 11.4502 9.74289 11.423 9.80058 11.423H10.5976L10.8517 10.5735C10.8721 10.5183 10.9111 10.4907 10.9688 10.4907C11.0264 10.4907 11.0654 10.5183 11.0858 10.5735L11.3399 11.423H12.1369C12.1946 11.423 12.2336 11.4502 12.2539 11.5047C12.2742 11.5591 12.258 11.6038 12.2052 11.6387L11.5641 12.1019L11.8066 12.9135C11.827 12.9692 11.8146 13.0139 11.7695 13.0476C11.7244 13.0813 11.675 13.0809 11.6214 13.0464L10.9688 12.5528ZM12.728 9.03975L14.3471 5.8125H12.8091L11.4788 8.44866L11.5458 8.58272C11.7583 8.62334 11.9639 8.68022 12.1625 8.75334C12.3608 8.82647 12.5493 8.92194 12.728 9.03975Z"
                  fill="white"
                />
              </svg>
            </div>
          </>
        ) : (
          <h2>No Group Leader Found</h2>
        )}
      </li>

      {/* {allMentorInfo && selectedClubId === clubRequest.id && (
        <ClubInformation
          clubRequest={clubRequest}
          setAllMentorInfo={setAllMentorInfo}
          onClubRequests={onClubRequests}
          isLoading={isLoading}
          setSelectedClubId={setSelectedClubId}
          setConfirmBox={setConfirmBox}
        />
      )}
        {confirmBox && selectedClubId === clubRequest.id && (
        <AcceptConfirmation
          clubRequest={clubRequest}
          setConfirmBox={setConfirmBox}
          setAllMentorInfo={setAllMentorInfo}
          onClubRequests={onClubRequests}
          isLoading = {isLoading}
          setIsLoading={setIsLoading}
          setSelectedClubId={setSelectedClubId}
        />
      )}
              {confirmBox && selectedClubId === clubRequest.id && (
        <RejectConfirmation
          clubRequest={clubRequest}
          setConfirmBox={setConfirmBox}
          setAllMentorInfo={setAllMentorInfo}
          onClubRequests={onClubRequests}
          isLoading = {isLoading}
          setIsLoading={setIsLoading}
          setSelectedClubId={setSelectedClubId}
        />
      )} */}
    </>
  );
};

const ClubInformation = ({
  clubRequest,
  setAllMentorInfo,
  onClubRequests,
  isLoading,
  setConfirmBox,
  setSelectedClubId,
}) => {
  const handleClubRequestAccept = () => {
    setAllMentorInfo(false);
    setConfirmBox(true);
  };

  const handleClubRequestReject = () => {
    setAllMentorInfo(false);
    setConfirmBox(true);
  };

  return (
    <div
      style={{
        position: "absolute",
        width: "36rem",
        height: "40.5rem",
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
          marginTop: "3.6rem",
        }}
      >
        <button
          style={{
            padding: "0.7rem 1rem",
            marginLeft: "0",
            marginRight: "2rem",
            width: "46%",
            fontWeight: "400",
            cursor: isLoading ? "not-allowed" : "pointer",
            textTransform: "none",
            fontSize: "1.3rem",
          }}
          className="btn2Style"
          onClick={handleClubRequestAccept}
        >
          Accept
        </button>
        <button
          style={{
            padding: "0.7rem 1rem",
            width: "46%",
            fontWeight: "400",
            cursor: isLoading ? "not-allowed" : "pointer",
            textTransform: "none",
            fontSize: "1.3rem",
          }}
          className="btn1Style"
          onClick={handleClubRequestReject}
        >
          Reject
        </button>
      </div>
    </div>
  );
};

const AcceptConfirmation = ({
  clubRequest,
  setAllMentorInfo,
  setConfirmBox,
  isLoading,
  setIsLoading,
}) => {
  const handleAccept = async (api, email, clubId) => {
    try {
      setIsLoading(true);
      const response = await axios.post(
        "https://9jadelivery.com/femaletechMobile/public/api/adminAllowedClub",
        {
          email: clubRequest.adminEmail,
          canAllowClub: true,
          clubId: clubRequest.id,
        }
      );

      console.log(response.data);
      if (response.status === 200) {
        setIsLoading(false);
        setAllMentorInfo(false);
        setConfirmBox(false);
      } else {
        console.log("Failed to accept club request: ", response.data);
      }
    } catch (error) {
      setIsLoading(false);
      console.log(error.message);
    }
  };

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
        gap: "2rem",
        paddingTop: "1.2rem",
      }}
    >
      <p
        style={{
          fontSize: "3rem",
          textAlign: "center",
        }}
      >
        Are you sure you want to proceed?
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
          onClick={handleAccept}
        >
          Proceed
        </button>
      </div>
    </div>
  );
};

const RejectConfirmation = ({
  clubRequest,
  setAllMentorInfo,
  setConfirmBox,
  isLoading,
  setIsLoading,
}) => {
  const handleReject = async (api, email, clubId) => {
    try {
      setIsLoading(true);
      const response = await axios.post(
        "https://9jadelivery.com/femaletechMobile/public/api/adminDeclinedClub",
        {
          email: clubRequest.adminEmail,
          canAllowClub: true,
          clubId: clubRequest.id,
        }
      );

      console.log(response.data);
      if (response.status === 200) {
        setIsLoading(false);
        setAllMentorInfo(false);
        setConfirmBox(false);
      } else {
        console.log("Failed to reject club request: ", response.data);
      }
    } catch (error) {
      setIsLoading(false);
      console.log(error.message);
    }
  };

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
        gap: "2rem",
        paddingTop: "1.2rem",
      }}
    >
      <p
        style={{
          fontSize: "3rem",
          textAlign: "center",
        }}
      >
        Are you sure you want to proceed?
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
          onClick={handleReject}
        >
          Proceed
        </button>
      </div>
    </div>
  );
};

export default Ajo;
