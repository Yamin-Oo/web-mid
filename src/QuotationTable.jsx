import {
  Box,
  Button,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableFooter,
  Typography,
  IconButton,
  Paper,
  Alert
} from "@mui/material";
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined';
import Delete from '@mui/icons-material/Delete';
import { styled } from '@mui/material/styles';

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

const TotalRow = styled(TableRow)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  '& .MuiTableCell-root': {
    color: theme.palette.primary.contrastText,
    fontWeight: 'bold',
    fontSize: '1.1rem',
  },
}));

function QuotationTable({ data, deleteByIndex, totalAmount, totalDiscount }) {
  if (!data || data.length === 0) {
    return (
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h5" gutterBottom>
          <ShoppingCartOutlined sx={{ mr: 1, verticalAlign: 'middle' }} />
          Quotation
        </Typography>
        <Alert severity="info" sx={{ mt: 2 }}>
          No items in quotation. Add items using the form on the left.
        </Alert>
      </Paper>
    );
  }

  const handleDelete = (index) => {
    deleteByIndex(index);
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" component="h2">
          Quotation Table
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {data.length} item(s) in quotation
        </Typography>
      </Box>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: 'primary.main' }}>
              <TableCell align="center" sx={{ color: 'white', fontWeight: 'bold' }}>
                Action
              </TableCell>
              <TableCell align="center" sx={{ color: 'white', fontWeight: 'bold' }}>
                Qty
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                Item
              </TableCell>
              <TableCell align="center" sx={{ color: 'white', fontWeight: 'bold' }}>
                Price/Unit (Baht)
              </TableCell>
              <TableCell align="center" sx={{ color: 'white', fontWeight: 'bold' }}>
                Discount (Baht)
              </TableCell>
              <TableCell align="right" sx={{ color: 'white', fontWeight: 'bold' }}>
                Amount (Baht)
              </TableCell>
            </TableRow>
          </TableHead>
          
          <TableBody>
            {data.map((item, index) => {
              const amount = item.qty * item.ppu - item.discount;
              return (
                <StyledTableRow key={index}>
                  <TableCell align="center">
                    <IconButton 
                      onClick={() => handleDelete(index)}
                      color="error"
                      size="small"
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                  <TableCell align="center">{item.qty}</TableCell>
                  <TableCell>{item.item}</TableCell>
                  <TableCell align="center">{item.ppu.toFixed(2)}</TableCell>
                  <TableCell align="center">
                    <Typography color="error.main" fontWeight="medium">
                      -{item.discount.toFixed(2)}
                    </Typography>
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 'medium' }}>
                    {amount.toFixed(2)}
                  </TableCell>
                </StyledTableRow>
              );
            })}
          </TableBody>
          
          <TableFooter>
            <TableRow>
              <TableCell colSpan={4} align="right">
                <Typography fontWeight="medium">Subtotal:</Typography>
              </TableCell>
              <TableCell align="center">
                <Typography fontWeight="medium">
                  {(data.reduce((sum, item) => sum + item.qty * item.ppu, 0)).toFixed(2)}
                </Typography>
              </TableCell>
              <TableCell align="right">
                <Typography fontWeight="medium">
                  {(data.reduce((sum, item) => sum + item.qty * item.ppu, 0)).toFixed(2)}
                </Typography>
              </TableCell>
            </TableRow>
            
            <TableRow>
              <TableCell colSpan={4} align="right">
                <Typography fontWeight="medium" color="error.main">
                  Total Discount:
                </Typography>
              </TableCell>
              <TableCell align="center">
                <Typography fontWeight="medium" color="error.main">
                  -{totalDiscount.toFixed(2)}
                </Typography>
              </TableCell>
              <TableCell align="right">
                <Typography fontWeight="medium" color="error.main">
                  -{totalDiscount.toFixed(2)}
                </Typography>
              </TableCell>
            </TableRow>
            
            <TotalRow>
              <TableCell colSpan={4} align="right">
                <Typography>GRAND TOTAL:</Typography>
              </TableCell>
              <TableCell align="center">
                <Typography>{totalAmount.toFixed(2)}</Typography>
              </TableCell>
              <TableCell align="right">
                <Typography>{totalAmount.toFixed(2)} Baht</Typography>
              </TableCell>
            </TotalRow>
          </TableFooter>
        </Table>
      </TableContainer>
      
      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          *Discount applies per lot (row)
        </Typography>
        <Button 
          variant="contained" 
          color="primary"
          onClick={() => window.print()}
        >
          Print Quotation
        </Button>
      </Box>
    </Paper>
  );
}

export default QuotationTable;