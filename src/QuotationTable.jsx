import { Box, Button, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, TableFooter, Typography, IconButton } from "@mui/material";
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined';
import Clear from '@mui/icons-material/Clear';
import Delete from '@mui/icons-material/Delete';

function QuotationTable({ data, deleteByIndex, clearItems }) {
  if (!data || data.length === 0) {
    return (
      <Box>
        <Typography variant="h4">Quotation</Typography>
        <Typography>
          <ShoppingCartOutlined /> No items
        </Typography>
      </Box>
    );
  }

  const handleDelete = (index) => {
    deleteByIndex(index);
  };

  const totalDiscount = data.reduce((acc, v) => acc + v.discount, 0);
  const grandTotal = data.reduce((acc, v) => acc + (v.qty * v.ppu - v.discount), 0);

  return (
    <Box>
      <Typography variant="h4">Quotation</Typography>
      <Button variant="outlined" startIcon={<Clear />} onClick={clearItems}>
        Clear
      </Button>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="center">-</TableCell>
              <TableCell align="center">Qty</TableCell>
              <TableCell align="center">Item</TableCell>
              <TableCell align="center">Price/Unit</TableCell>
              <TableCell align="center">Discount</TableCell>
              <TableCell align="center">Amount</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((v, i) => {
              const amount = v.qty * v.ppu - v.discount;
              return (
                <TableRow key={i}>
                  <TableCell align="center">
                    <IconButton onClick={() => handleDelete(i)}>
                      <Delete />
                    </IconButton>
                  </TableCell>
                  <TableCell align="center">{v.qty}</TableCell>
                  <TableCell>{v.item}</TableCell>
                  <TableCell align="center">{v.ppu}</TableCell>
                  <TableCell align="center">{v.discount}</TableCell>
                  <TableCell align="right">{amount}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={5} align="right">Total Discount</TableCell>
              <TableCell align="right">{totalDiscount}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell colSpan={5} align="right">Total</TableCell>
              <TableCell align="right">{grandTotal}</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default QuotationTable;