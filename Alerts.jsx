import { useEffect, useState } from "react";
import { Container } from "@mui/material";
import { fetchAlerts } from "../api/api";
import AlertCard from "../components/AlertCard";

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetchAlerts().then(res => setAlerts(res.data));
  }, []);

  return (
    <Container sx={{ mt: 4 }}>
      <h2>All Alerts</h2>
      {alerts.map((alert, index) => (
        <AlertCard key={index} alert={alert} />
      ))}
    </Container>
  );
};

export default Alerts;
