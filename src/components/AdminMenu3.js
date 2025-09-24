import { useEffect } from "react";

export const AdminMenu3 = ({
  children,
  menu3Active,
  setMenu3Active,
  menu,
  setMenuLength,
  setEditMode,
  setFilePreview,
  setCreateFundHer,
}) => {
  useEffect(() => {
    setMenuLength(menu.length);
  }, [setMenuLength, menu.length]);

  function handleClick(id) {
    setMenu3Active(id);
    setEditMode(false);
    setFilePreview(false);
    setCreateFundHer(false);
  }

  return (
    <>
      <div className="admin-menu2">
        <ul>
          {menu.map((item, index) => (
            <AdminMenu3Item
              key={item.id}
              title={item.title}
              menu3Active={menu3Active}
              id={item.id}
              onHandleClick={handleClick}
            />
          ))}
        </ul>
      </div>
      {children}
    </>
  );
};

const AdminMenu3Item = ({ title, id, menu3Active, onHandleClick }) => {
  return (
    <li
      style={{
        borderBottom:
          menu3Active === id ? "2px solid #C30532" : "2px solid #474747",
      }}
      onClick={() => onHandleClick(id)}
    >
      <h4
        style={{
          color: menu3Active === id ? "#C30532" : "#474747",
          fontSize: "9px",
        }}
      >
        {title}
      </h4>
    </li>
  );
};

export default AdminMenu3;



