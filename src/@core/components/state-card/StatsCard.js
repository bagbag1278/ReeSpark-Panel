// ** Third Party Components
import classnames from "classnames";
import {
  TrendingUp,
  User,
  Box,
  DollarSign,
  Layers,
  MessageCircle,UserPlus,
} from "react-feather";

// ** Custom Components
import Avatar from "@components/avatar";

// ** Reactstrap Imports
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  CardText,
  Row,
  Col,
  
} from "reactstrap";
import {
  useGetAllCommentsList,
  useGetAllCourses,
  useGetAllUsers,
} from "../../../core/services/api/Admin/handelUsers";

const StatsCard = ({ cols }) => {
  const { data } = useGetAllUsers({
    currentPage: null,
    rowsPerPage: null,
  });
  const totalUser = data?.totalCount;

  const { data: course } =useGetAllCourses({
    currentPage: null,
    rowsPerPage: null,
  });
  const totalCourse = course?.totalCount;
  const { data: Teacher } = useGetAllUsers({
    roleId: 2,
  });
  const totalTeacher = Teacher?.totalCount;

  const { data: Comment } = useGetAllCommentsList({
    currentPage: null,
    rowsPerPage: null,
  });
  const totalComment = Comment?.totalCount;

  const Data = [
    {
      title: { totalUser },
      subtitle: "کاربران فعال",
      color: "light-primary",
      icon: <User size={24} />,
    },
    {
      title: {totalCourse},
      subtitle: "دوره ها",
      color: "light-info",
      icon: <Layers size={24} />,
    },
    {
      title: { totalTeacher },
      subtitle: "اساتید",
      color: "light-danger",
      icon: <UserPlus size={24} />,
    },
    {
      title: { totalComment },
      subtitle: "کامنت ها",
      color: "light-success",
      icon: <MessageCircle size={24} />,
    },
  ];

  const renderData = () => {
    return Data.map((item, index) => {
      const colMargin = Object.keys(cols);
      const margin = index === 2 ? "sm" : colMargin[0];
      return (
        <Col
          key={index}
          {...cols}
          className={classnames({
            [`mb-2 mb-${margin}-0`]: index !== Data.length - 1,
          })}
        >
          <div className="d-flex align-items-center">
            <Avatar color={item.color} icon={item.icon} className="me-2" />
            <div className="my-auto">
              <h4 className="fw-bolder mb-0">{item.title.totalUser}</h4>
              <h4 className="fw-bolder mb-0">{item.title.totalTeacher}</h4>
              <h4 className="fw-bolder mb-0">{item.title.totalComment}</h4>
              <h4 className="fw-bolder mb-0">{item.title.totalCourse}</h4>
              <CardText className="font-small-3 mb-0">{item.subtitle}</CardText>
            </div>
          </div>
        </Col>
      );
    });
  };

  return (
    <Card className="card-statistics">
      <CardHeader>
        <CardTitle tag="h5" className="text-primary">
          آمار سایت
        </CardTitle>
        <CardText className="card-text font-small-2 me-25 mb-0"></CardText>
      </CardHeader>
      <CardBody className="statistics-body">
        <Row>{renderData()}</Row>
      </CardBody>
    </Card>
  );
};

export default StatsCard;
