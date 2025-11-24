import { Box, Typography, useTheme } from "@mui/material";
import { DataGrid, type GridColDef, type GridRenderCellParams } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import { mockDataInvoices, type InvoicesData } from "../../data/mockData";
import Header from "../../components/Header";

const Invoices = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const columns: GridColDef<InvoicesData>[] = [
    { field: "id", headerName: "ID" },
    {
      field: "name",
      headerName: "Name",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    { field: "phone", headerName: "Phone Number", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },
    {
      field: "cost",
      headerName: "Cost",
      flex: 1,
      renderCell: (params: GridRenderCellParams<InvoicesData>) => (
        <Typography 
        color={colors.greenAccent[500]}
        height="100%"
        alignContent="center"
        >
            ${params.row.cost}
        </Typography>
    )
    },
    { field: "date", headerName: "Date", flex: 1 },
  ];
  return (
    <Box m="20px">
      <Header
        title="INVOICES"
        subtitle="List of Invoices Balances"
      />
      <Box m="40px 0 0 0" height="75vh">
        <DataGrid<InvoicesData>
          rows={mockDataInvoices}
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
            },
            "& .MuiDataGrid-virtualScroller": {
              backgroundColor: colors.primary[400],
            },
            // "& .MuiDataGrid-footerContainer": {
            //   borderTop: "none",
            //   backgroundColor: colors.blueAccent[700],
            // },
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
          checkboxSelection
          hideFooter
          autoHeight
        />
      </Box>
    </Box>
  );
};

export default Invoices;
