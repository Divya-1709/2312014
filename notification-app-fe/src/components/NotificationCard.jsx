import {Card, CardContent, Typography } from "@mui/material";
export function NotificationCard({notification }) {
  if (!notification) return null;
  const 
  {
    id,
    title,
    message ,
    type,
    placement ,
    event,
    createdAt,
  } = notification;
  return (
    <Card variant="outlined" sx={{borderRadius: 2}} data-id={id}>
      <CardContent>
        
    <Typography variant="subtitle2" fontWeight={700} gutterBottom>
    {title ?? type ?? "Notification"}
    </Typography>
    <Typography variant="body2" color="text.secondary">
    {message ?? placement ?? event ?? ""}
    </Typography>
    {createdAt ? (
    <Typography variant="caption" display="block" sx={{ mt: 1 }}>
    {new Date(createdAt).toLocaleString()}
    </Typography>
    ) : null}
      </CardContent>
    </Card>
  );
}

