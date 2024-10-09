// import React, { useState, useEffect } from "react";
import { Search } from "./AdminNavbar";

const AllMembers = ({ mobileAnalytics }) => {
  // const [currentItem, setCurrentItem] = useState("");

  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        flexDirection: "column",
        width: "71rem",
        height: "65rem",
        borderRadius: "12px",
        background: "#ffffff",
        overflow: "auto",
        left: "32rem",
        top: "3rem",
        pointerEvents: "all",
        zIndex: 999,
        padding: "1.8rem",
      }}
      className="all-members"
    >
      <div
        style={{
          marginBottom: "2rem",
        }}
      >
        <Search />
      </div>
      <table className="all-members recent-actions">
        <thead>
          <tr
            style={{
              borderBottom: "1px solid #d5d5d5",
            }}
          >
            <th
              colSpan="2"
              style={{
                width: "29%",
                paddingLeft: "1.2rem",
              }}
            >
              Name
            </th>
            <th
              colSpan="2"
              style={{
                width: "30%",
              }}
            >
              Email
            </th>
            <th
              colSpan="2"
              style={{
                width: "20%",
              }}
            >
              Profile
            </th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {mobileAnalytics.allUser?.map((item, index) => {
            return <TableRow member={item} index={index} />;
          })}
        </tbody>
      </table>
    </div>
  );
};

const TableRow = ({ member, index }) => {
  let firstLetter = member.fullName?.charAt(0);
  let memberPicture;

  if (member.picture?.includes("images")) {
    if (member.picture?.includes("app")) {
      memberPicture = (
        <div
          style={{
            width: "3rem",
          }}
        >
          <img
            src={member.picture}
            alt="Member"
            style={{
              width: "100%",
              borderRadius: "4px",
            }}
          />
        </div>
      );
    } else {
      memberPicture = (
        <div
          style={{
            width: "3rem",
          }}
        >
          <img
            src={
              "https://9jadelivery.com/femaletechMobile/storage/app/" +
              member.picture
            }
            alt="Member"
            style={{
              width: "100%",
              borderRadius: "4px",
            }}
          />
        </div>
      );
    }
  } else {
    memberPicture = (
      <div
        style={{
          background: "#c30532",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          borderRadius: "50%",
          height: "3rem",
          width: "3rem",
        }}
      >
        <p
          style={{
            color: "#ffffff",
            fontSize: "1.2rem",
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
          paddingLeft: "1.2rem",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "1rem",
            alignItems: "center",
          }}
        >
          {memberPicture}
          {member.fullName}
        </div>
      </td>
      <td></td>
      <td
        style={{
          verticalAlign: "middle",
        }}
      >
        {member.email}
      </td>
      <td></td>
      <td
        style={{
          fontSize: "1.2rem",
          verticalAlign: "middle",
        }}
      >
        {member.whatDoYouDo ? member.whatDoYouDo : "Nill"}
      </td>
      <td></td>
      <td
        style={{
          color: "#C30532",
          fontWeight: "500",
          verticalAlign: "middle",
        }}
      >
        toggle
      </td>
    </tr>
  );
};

export default AllMembers;
