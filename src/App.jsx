import { useState, useEffect } from "react";
import {
  Container,
  Grid,
  Paper,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Typography,
  Box,
  Alert
} from "@mui/material";
import QuotationTable from "./QuotationTable";
import initialData from './data.json';

const products = [
  { code: "p001", name: "Product A", price: 100 },
  { code: "p002", name: "Product B", price: 200 },
  { code: "p003", name: "Product C", price: 150 },
  { code: "p004", name: "Product D", price: 250 },
];

function App() {
  const [dataItems, setDataItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(products[0].code);
  const [ppu, setPpu] = useState(products[0].price);
  const [quantity, setQuantity] = useState(1);
  const [discount, setDiscount] = useState(0);
  const [error, setError] = useState('');

  // Load initial data from JSON
  useEffect(() => {
    setDataItems(initialData);
  }, []);

  const handleProductChange = (event) => {
    const code = event.target.value;
    setSelectedProduct(code);
    const product = products.find((p) => p.code === code);
    setPpu(product.price);
    setError('');
  };

  const addItem = () => {
    // Validation
    if (quantity <= 0) {
      setError('Quantity must be greater than 0');
      return;
    }
    if (discount < 0) {
      setError('Discount cannot be negative');
      return;
    }
    if (discount > (ppu * quantity)) {
      setError('Discount cannot exceed total amount');
      return;
    }

    const product = products.find((p) => p.code === selectedProduct);
    const newItem = {
      item: product.name,
      ppu,
      qty: quantity,
      discount,
    };

    setDataItems((prevItems) => {
      // Check for redundant items (same name AND same price)
      const existingIndex = prevItems.findIndex(
        (item) => item.item === newItem.item && item.ppu === newItem.ppu
      );
      
      if (existingIndex !== -1) {
        // Merge redundant items: combine quantity and discount
        const updatedItems = [...prevItems];
        updatedItems[existingIndex] = {
          ...updatedItems[existingIndex],
          qty: updatedItems[existingIndex].qty + newItem.qty,
          discount: updatedItems[existingIndex].discount + newItem.discount,
        };
        return updatedItems;
      } else {
        // Add as new item
        return [...prevItems, newItem];
      }
    });

    // Reset form
    setQuantity(1);
    setDiscount(0);
    setError('');
  };

  const deleteByIndex = (index) => {
    setDataItems((prevItems) => prevItems.filter((_, i) => i !== index));
  };

  const clearItems = () => {
    setDataItems([]);
  };

  const calculateTotalAmount = () => {
    return dataItems.reduce((total, item) => {
      return total + (item.qty * item.ppu - item.discount);
    }, 0);
  };

  const calculateTotalDiscount = () => {
    return dataItems.reduce((total, item) => total + item.discount, 0);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Quotation Application
      </Typography>
      
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, backgroundColor: '#f5f5f5' }}>
            <Typography variant="h6" gutterBottom>
              Add Item
            </Typography>
            
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel>Item</InputLabel>
                  <Select 
                    value={selectedProduct} 
                    label="Item" 
                    onChange={handleProductChange}
                  >
                    {products.map((p) => (
                      <MenuItem key={p.code} value={p.code}>
                        {p.name} (${p.price})
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  label="Price Per Unit"
                  type="number"
                  fullWidth
                  value={ppu}
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    if (value >= 0) setPpu(value);
                  }}
                  InputProps={{ inputProps: { min: 0 } }}
                />
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  label="Quantity"
                  type="number"
                  fullWidth
                  value={quantity}
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    if (value > 0) setQuantity(value);
                  }}
                  InputProps={{ inputProps: { min: 1 } }}
                />
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  label="Discount (per lot)"
                  type="number"
                  fullWidth
                  value={discount}
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    if (value >= 0) setDiscount(value);
                  }}
                  helperText="Discount applies to the whole lot"
                  InputProps={{ inputProps: { min: 0 } }}
                />
              </Grid>
              
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button 
                    variant="contained" 
                    fullWidth 
                    onClick={addItem}
                    size="large"
                  >
                    Add Item
                  </Button>
                  <Button 
                    variant="outlined" 
                    fullWidth 
                    onClick={clearItems}
                    size="large"
                  >
                    Clear All
                  </Button>
                </Box>
              </Grid>
              
              <Grid item xs={12}>
                <Paper sx={{ p: 2, mt: 2, bgcolor: 'primary.light', color: 'primary.contrastText' }}>
                  <Typography variant="body2">
                    Preview: {quantity} × {ppu} - {discount} = {(quantity * ppu - discount).toFixed(2)} Baht
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={8}>
          <QuotationTable 
            data={dataItems} 
            deleteByIndex={deleteByIndex}
            totalAmount={calculateTotalAmount()}
            totalDiscount={calculateTotalDiscount()}
          />
        </Grid>
      </Grid>
    </Container>
  );
}

export default App;