import { Box, useTheme } from "@mui/material";
import { ResponsiveBar } from "@nivo/bar";
import { tokens } from "../theme";
// import { mockBarData as data } from "../data/mockData";

const data = [
  { country: "AD", hotdog: 104, burger: 129 },
  { country: "AE", hotdog: 155, burger: 157 },
];
const Bar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box height="400px">
      <ResponsiveBar /* or Bar for fixed dimensions */
        data={data}
        keys={["hotdog", "burger"]} // ← bắt buộc nếu vẽ bar
        indexBy="country"
        margin={{ top: 50, right: 130, bottom: 50, left: 60 }}
        axisBottom={{ legend: "Country", legendOffset: 32 }}
        axisLeft={{ legend: "Food", legendOffset: -40 }}
      />
    </Box>
  );
};

export default Bar;
