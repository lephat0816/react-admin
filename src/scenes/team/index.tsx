import { Box, Typography, useTheme } from "@mui/material";
import {
  DataGrid,
  type GridColDef,
  type GridRenderCellParams,
} from "@mui/x-data-grid";
import { tokens } from "../../theme";
import { mockDataTeam, type TeamMember } from "../../data/mockData";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import LockOpenOutlinedIcon from "@mui/icons-material/LockOpenOutlined";
import SecurityOutlineIcon from "@mui/icons-material/SecurityOutlined";
import Header from "../../components/Header";

const Team = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const columns: GridColDef<TeamMember>[] = [
    { field: "id", headerName: "ID" },
    {
      field: "name",
      headerName: "Name",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "age",
      headerName: "Age",
      type: "number",
      headerAlign: "left",
      align: "left",
    },
    { field: "phone", headerName: "Phone Number", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },
    {
      field: "accessLevel",
      headerName: "Access Level",
      flex: 1,
      renderCell: (params: GridRenderCellParams<TeamMember>) => {
        const access = params.row.access;
        return (
          <Box sx={{ height: "100%", display: "flex", alignItems: "center",}}>
            <Box
              sx={{
                width: "60%",
                m: "0 auto",
                p: "5px",
                display: "flex",
                justifyContent: "center",
                backgroundColor:
                  access === "admin"
                    ? colors.greenAccent[600]
                    : access === "manager"
                    ? colors.greenAccent[700]
                    : colors.greenAccent[700],
                borderRadius: "4px",
              }}
            >
              {access === "admin" ? <AdminPanelSettingsOutlinedIcon /> : null}
              {access === "manager" ? <SecurityOutlineIcon /> : null}
              {access === "user" ? <LockOpenOutlinedIcon /> : null}
              <Typography color={colors.grey[100]} sx={{ ml: "5px" }}>
                {access}
              </Typography>
            </Box>
          </Box>
        );
      },
    },
  ];
  return (
    <Box m="20px">
      <Header title="TEAM" subtitle="Managing the Team Members" />
      <Box m="40px 0 0 0" height="75vh">
        <DataGrid<TeamMember>
          rows={mockDataTeam}
          columns={columns}
          
          sx={{
            // backgroundColor: "transparent",
            // "& .Mui-selected": {
            //   borderColor: "inherit !important",
            // },

            "--DataGrid-t-header-background-base": `${colors.blueAccent[700]} !important`,
            "--DataGrid-t-cell-background-pinned": `${colors.blueAccent[700]} !important`,
            // "--DataGrid-t-color-background-base": `${colors.primary[800]} !important`,
            // "--DataGrid-t-color-background-overlay": "inherit !important",
            // "--DataGrid-t-color-foreground-accent": "inherit !important",
            // "--DataGrid-t-color-interactive-selected": `${colors.primary[500]} !important`,
            // "--DataGrid-t-color-interactive---DataGrid-t-color-interactive-focus": `${colors.primary[700]} !important`,
            "--DataGrid-t-color-interactive-focus": "none !important",
            "& .MuiDataGrid-root": {
              border: "none",
            },
            "& .MuiDataGrid-cell": {
              borderBottom: "none",
            },
            "& .name-column--cell": {
              color: colors.greenAccent[300],
            },
            "& .MuiDataGrid-columnHeaders": {
              color: colors.grey[100],
              borderBottom: "none",
              backgroundColor: "red !important",
            },
            "& .MuiDataGrid-virtualScroller": {
              backgroundColor: colors.primary[400],
            },
            "& .MuiDataGrid-footerContainer": {
              borderTop: "none",
              backgroundColor: colors.blueAccent[700],
            },
            "& .MuiCheckbox-root": {
              color: `${colors.greenAccent[400]} !important`,
            },
          }}
        />
      </Box>
    </Box>
  );
};

export default Team;
