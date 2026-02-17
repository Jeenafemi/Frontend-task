import { Card, CardContent, Typography } from "@mui/material";

const AlertCard = ({ alert }) => {
  return (
    <Card sx={{ mb: 2, borderLeft: "6px solid red" }}>
      <CardContent>
        <Typography variant="h6" color="error">
          {alert.parameter} Threshold Violated
        </Typography>
        <Typography>Device: {alert.device_id}</Typography>
        <Typography>Value: {alert.value}</Typography>
        <Typography>Time: {alert.timestamp}</Typography>
      </CardContent>
    </Card>
  );
};

export default AlertCard;
