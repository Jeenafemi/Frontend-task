import { useEffect, useState } from "react";
import { Grid, Container } from "@mui/material";
import { fetchLatestSensors, fetchStats, fetchAlerts } from "../api/api";
import StatCard from "../components/StatCard";
import AlertCard from "../components/AlertCard";

const Dashboard = () => {
  const [stats, setStats] = useState({});
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetchStats().then(res => setStats(res.data));
    fetchAlerts().then(res => setAlerts(res.data));
  }, []);

  return (
    <Container sx={{ mt: 4 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <StatCard title="Total Messages" value={stats.total_messages} />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard title="Active Alerts" value={stats.active_alerts} />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard title="Devices Online" value={stats.devices_online} />
        </Grid>
      </Grid>

      <h2 style={{ marginTop: "30px" }}>Recent Alerts</h2>
      {alerts.slice(0, 3).map((alert, index) => (
        <AlertCard key={index} alert={alert} />
      ))}
    </Container>
  );
};

export default Dashboard;
