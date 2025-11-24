import { Box, useTheme } from "@mui/material";
import {
  DataGrid,
  type GridColDef,
} from "@mui/x-data-grid";
import { tokens } from "../../theme";
import { mockDataContacts, type ContactData } from "../../data/mockData";
import Header from "../../components/Header";

const Contacts = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const columns: GridColDef<ContactData>[] = [
    { field: "id", headerName: "ID", flex: 0.5 },
    { field: "registrarId", headerName: "Registra ID" },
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
    { field: "address", headerName: "Address", flex: 1 },
    { field: "city", headerName: "City", flex: 1 },
    { field: "zipCode", headerName: "Zipcode", flex: 1 },
  ];
  return (
    <Box m="20px">
      <Header
        title="CONTACTS"
        subtitle="List of Contacts for Future Reference"
      />
      <Box m="40px 0 0 0" height="75vh">
        <DataGrid<ContactData>
          rows={mockDataContacts}
          columns={columns}
          sx={{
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
              // backgroundColor: "red !important",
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
            "& .MuiDataGrid-toolbar": {
              backgroundColor: colors.blueAccent[700],
            },
            "& .MuiDataGrid-columnHeader": {
              backgroundColor: colors.blueAccent[500],
            },
          }}
          showToolbar
        />
      </Box>
    </Box>
  );
};

export default Contacts;
