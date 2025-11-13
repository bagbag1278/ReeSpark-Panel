import {
  Card,
  CardHeader,
  CardBody,
  CardTitle,
  CardText,
  CardLink,
} from "reactstrap";

// ** Reactstrap Imports
import { Row, Col } from "reactstrap";

import { ThemeColors } from "@src/utility/context/ThemeColors";
import { useContext } from "react";
import StatsCard from "../@core/components/state-card/StatsCard";
import CardCongratulations from "../@core/components/can-card/CardCongratulations";
import "@styles/react/libs/charts/apex-charts.scss";
import "@styles/base/pages/dashboard-ecommerce.scss";
// import Earnings from "../@core/components/card-earning/Earnings";
// import GoalOverview from "../@core/components/card-goal/GoalOverview";
import ThirdPageOfHome from "../components/home/ThirdPageOfHome";
import {
  useDashBoardReport,
  useLandingReport,
} from "../core/services/api/landing/LandingApi";
import SubscribersGained from "../components/subscribe/SubscribersGained";
import SecoundOfHome from "../components/home/SecoundOfHome";
import StatsHorizontal from "../@core/components/widgets/stats/StatsHorizontal";
import { FileText, Shield, User, UserCheck, UserMinus, Users, UserX } from "react-feather";
import { useGetAllUsers } from "../core/services/api/Admin/handelUsers";

const Home = () => {
  // ** Context
  const context = useContext(ThemeColors);
  const { data: DashBoardReport } = useDashBoardReport();
  const { colors } = useContext(ThemeColors);
  const { data } = useLandingReport();
    const { data: Admin } = useGetAllUsers({
      roleId: 1,
    });
    const totalAdminStor = Admin?.totalCount;
  return (
    <div>
      <Row className="match-height">
        <Col xl="4" md="6" xs="12">
          <CardCongratulations />
        </Col>{" "}
        <Col xl="8" md="12" xs="12">
          <StatsCard cols={{ xl: "3", sm: "6" }} />
        </Col>
      </Row>
      <Row>
        <Col xl="4" md="12" xs="12">
          <StatsHorizontal
            color="warning"
            statTitle=" تعداد خبر ها"
            icon={<FileText size={25} />}
            renderStats={
              <h3 className="fw-bolder mb-75">{data && data.newsCount}</h3>
            }
          />
        </Col>
        <Col xl="4" md="12" xs="12">
          <StatsHorizontal
            color=""
            statTitle=" تعداد دانشجو"
            icon={<User size={25} />}
            renderStats={
              <h3 className="fw-bolder mb-75">{data && data.studentCount}</h3>
            }
          />
        </Col>
        <Col xl="4" md="12" xs="12">
          <StatsHorizontal
            color="success"
            statTitle={<span className="">تعداد ادمین</span>}
            icon={<UserCheck size={25} />}
            renderStats={
              <h3 className="fw-bolder mb-75 ">{totalAdminStor}</h3>
            }
          />
        </Col>
      </Row>

      <Row className="match-height"></Row>
      <Row>
        {" "}
        <Col xl="6" md="4" xs="12">
          <ThirdPageOfHome
            DashBoardReport={DashBoardReport}
            success={colors.primary.main}
          />
        </Col>
        <Col xl="6" md="4" xs="12">
          <SecoundOfHome
            DashBoardReport={DashBoardReport}
            success={colors.primary.main}
          />
        </Col>
      </Row>
    </div>
  );
};

export default Home;
