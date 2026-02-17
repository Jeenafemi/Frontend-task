import { useEffect, useState } from "react";
import { Container, Button } from "@mui/material";
import { fetchRawData } from "../api/api";
import SensorTable from "../components/SensorTable";

const RawData = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchRawData(page).then(res => setData(res.data));
  }, [page]);

  return (
    <Container sx={{ mt: 4 }}>
      <h2>Raw Sensor Data</h2>
      <SensorTable data={data} />

      <div style={{ marginTop: "20px" }}>
        <Button onClick={() => setPage(page - 1)} disabled={page === 1}>
          Previous
        </Button>
        <Button onClick={() => setPage(page + 1)}>
          Next
        </Button>
      </div>
    </Container>
  );
};

export default RawData;
