import { Box, Typography, Stack, useMediaQuery, useTheme } from "@mui/material";
import { Clock } from "lucide-react";
import { useTranslation } from "react-i18next";
import rectangle122 from "../../assets/img/Rectangle 122.png";
import rectangle123 from "../../assets/img/Rectangle 122-2.png";
import rectangle124 from "../../assets/img/Rectangle 122-3.png";

const Cardsnews = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const newsItems = [
    {title: t("title15"), date: t("date"), image: rectangle122 },
    {title: t("newsTitle1"), date: t("date1"), image: rectangle123 },
    {title: t("newsTitle2"), date: t("date1"), image: rectangle124 }
  ];

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3, py: isMobile ? 4 : 0, px: { xs: 2, md: 6 } }}>
      {newsItems.map((item) => (
        <Box key={item.id} sx={{ bgcolor: "white", border: "1px solid #e0e0e0", width: {lg:"380px"}, transition: "0.3s", "&:hover": { borderColor: "#E8961E" } }}>
          <Box component="img" src={item.image} alt={item.title} sx={{ width: "100%", height: 220, objectFit: "cover", display: {lg:"block",xs:"none"} }} />
          <Box sx={{ p: "1rem 1.25rem" }}>
            <Typography sx={{ color: "#1C1C2E", fontWeight: 600, fontSize: "1rem", mb: 2, lineHeight: 1.4 }}>{item.title}</Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <Clock size={14} color="#E8961E" />
              <Typography sx={{ color: "#888", fontWeight: 500, fontSize: "0.8rem" }}>{item.date}</Typography>
            </Stack>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default Cardsnews;