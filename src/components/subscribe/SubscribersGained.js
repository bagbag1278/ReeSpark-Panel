// ** React Imports
import { useEffect, useState } from "react";

// ** Third Party Components
import axios from "axios";
import { Users } from "react-feather";

// ** Custom Components
import StatsWithAreaChart from "./StatsWithAreaChart";
import { useGetAllUsers } from "../../core/services/api/Admin/handelUsers";

const SubscribersGained = () => {
  // ** State
  const { data } = useGetAllUsers({
    currentPage: null,
    rowsPerPage: null,
  });
  const totalUser = data?.totalCount;

  return data !== null ? (
    <StatsWithAreaChart
      icon={<Users size={21} />}
      color="success"
      stats={ totalUser }
      statTitle="دوره های تایید شده"
      series={ totalUser }
      type="area"
    />
  ) : null;
};

export default SubscribersGained;
