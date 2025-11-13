// ** React Imports
import { Link, useNavigate } from "react-router-dom";

// ** Custom Components
import Avatar from "@components/avatar";

// ** Third Party Components
import {
  User,
  Mail,
  CheckSquare,
  MessageSquare,
  Settings,
  CreditCard,
  HelpCircle,
  Power,LogOut
} from "react-feather";

// ** Reactstrap Imports
import {
  UncontrolledDropdown,
  DropdownMenu,
  DropdownToggle,
  DropdownItem,
} from "reactstrap";

// ** Default Avatar Image
import defaultAvatar from "@src/assets/images/portrait/small/avatar-s-11.jpg";
import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";
import { useGetStudentProfile } from "../../../../core/services/api/panel/GetProfile";
import {
  getItem,
  removeItem,
} from "../../../../core/services/storage/storage.api";
import NoProfile from "../../../../images/profile.png";
const UserDropdown = () => {
  const navigate = useNavigate();
  const MySwal = withReactContent(Swal);
  const handelLogOut = () => {
    removeItem("token");
    removeItem("id");
    removeItem("roles");
    navigate("/login");
  };

  const { data: Information } = useGetStudentProfile();
  const userId = getItem("id");
  const handelGoToUserDetails = () => {
    navigate(`UserPage/${userId}`);
  };
  const Roles = getItem("roles");
  console.log(Roles, "Roles");

  const handleSuspendedClick = () => {
    return MySwal.fire({
      title: "آیا مطمئنید که میخواهید از حساب کاربری خود خارج شوید",
      text: "درصورت خروج دوباره باید فرایند ورود را طی کنید",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "بله",
      cancelButtonText: "لغو",
      customClass: {
        confirmButton: "btn btn-primary",
        cancelButton: "btn btn-outline-danger ms-1",
      },
      buttonsStyling: false,
    }).then(function (result) {
      if (result.value) {
        handelLogOut();
      }
    });
  };
  return (
    <UncontrolledDropdown tag="li" className="dropdown-user nav-item">
      {/* TODO */}
      <DropdownToggle
        href="/"
        tag="a"
        className="nav-link dropdown-user-link"
        onClick={(e) => e.preventDefault()}
      >
        <div className="user-nav d-sm-flex d-none">
          <span className="user-name fw-bold ">
            Mehrab
          </span>
          <span className="user-status">
            {Roles.includes("Administrator") && Roles.includes("Teacher")
              ? "ادمین و استاد"
              : Roles.includes("Administrator")
              ? "ادمین"
              : Roles.includes("Teacher")
              ? "استاد"
              : ""}
          </span>
        </div>
        <Avatar
          img={
            Information?.currentPictureAddress &&
            Information?.currentPictureAddress !== "Not-set"
              ? Information?.currentPictureAddress
              : NoProfile
          }
          imgHeight="40"
          imgWidth="40"
          status="online"
        />
      </DropdownToggle>
      <DropdownMenu start>
        <DropdownItem
          tag={Link}
          to={`UserPage/${userId}`}
          // onClick={(e) => {
          //   e.preventDefault();
          //   handelGoToUserDetails();
          // }}
        >
          <User size={14} className="me-75" />
          <span className="align-middle">پروفایل</span>
        </DropdownItem>
        <DropdownItem onClick={handleSuspendedClick} className="w-100">
          <LogOut  size={14} className="me-75 text-danger"  />
          <span className="align-middle text-danger ">خروج</span>
        </DropdownItem>
      </DropdownMenu>
    </UncontrolledDropdown>
  );
};

export default UserDropdown;
