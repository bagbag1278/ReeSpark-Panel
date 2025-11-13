// ** Icons Imports
import { Award } from "react-feather";

// ** Custom Components
import Avatar from "@components/avatar";

// ** Reactstrap Imports
import { Card, CardBody, CardText } from "reactstrap";

// ** Images
import decorationLeft from "@src/assets/images/elements/decore-left.png";
import decorationRight from "@src/assets/images/elements/decore-right.png";
import { useGetAllUsers } from "../../../core/services/api/Admin/handelUsers";

const CardCongratulations = () => {
  const { data } = useGetAllUsers({
    currentPage: null,
    rowsPerPage: null,
  });
  const totalUser = data?.totalCount;
  return (
    <Card className="card-congratulations">
      <CardBody className="text-center">
        <img
          className="congratulations-img-left"
          src={decorationLeft}
          alt="decor-left"
        />
        <img
          className="congratulations-img-right"
          src={decorationRight}
          alt="decor-right"
        />
        <Avatar
          icon={<Award size={28} />}
          className="shadow"
          color="primary"
          size="xl"
        />
        <div className="text-center">
          <h1 className="mb-1 text-white">تبریک میگم</h1>
          <CardText className="m-auto w-75">
            تبریک میگم آمار سایت به<strong>{totalUser}</strong> نفر رسید
          </CardText>
        </div>
      </CardBody>
    </Card>
  );
};

export default CardCongratulations;
