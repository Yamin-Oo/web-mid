import { useState, useEffect } from "react";
import { Container, Grid, Paper, Button, FormControl, InputLabel, Select, MenuItem, TextField } from "@mui/material";
import QuotationTable from "./QuotationTable";
import initialData from './data.json';

const products = [
  { code: "p001", name: "Product A", price: 100 },
  { code: "p002", name: "Product B", price: 200 },
  { code: "p003", name: "Product C", price: 150 },
  { code: "p004", name: "Product D", price: 250 },
];

function App() {
  const [dataItems, setDataItems] = useState(initialData);
  const [selectedProduct, setSelectedProduct] = useState(products[0].code);
  const [ppu, setPpu] = useState(products[0].price);
  const [quantity, setQuantity] = useState(1);
  const [discount, setDiscount] = useState(0);

  const handleProductChange = (event) => {
    const code = event.target.value;
    setSelectedProduct(code);
    const product = products.find((p) => p.code === code);
    setPpu(product.price);
  };

  const addItem = () => {
    const product = products.find((p) => p.code === selectedProduct);
    const newItem = {
      item: product.name,
      ppu,
      qty: quantity,
      discount,
    };

    setDataItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.item === newItem.item && item.ppu === newItem.ppu
      );
      if (existingIndex !== -1) {
        // Merge: add qty and discount
        const updatedItems = [...prevItems];
        updatedItems[existingIndex].qty += newItem.qty;
        updatedItems[existingIndex].discount += newItem.discount;
        return updatedItems;
      } else {
        // Add new
        return [...prevItems, newItem];
      }
    });

    // Reset form
    setQuantity(1);
    setDiscount(0);
  };

  const deleteByIndex = (index) => {
    setDataItems((prevItems) => prevItems.filter((_, i) => i !== index));
  };

  const clearItems = () => {
    setDataItems([]);
  };

  return (
    <Container>
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2, backgroundColor: "#e4e4e4" }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel>Item</InputLabel>
                  <Select value={selectedProduct} label="Item" onChange={handleProductChange}>
                    {products.map((p) => (
                      <MenuItem key={p.code} value={p.code}>
                        {p.name}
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
                  onChange={(e) => setPpu(Number(e.target.value))}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Quantity"
                  type="number"
                  fullWidth
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Discount"
                  type="number"
                  fullWidth
                  value={discount}
                  onChange={(e) => setDiscount(Number(e.target.value))}
                />
              </Grid>
              <Grid item xs={12}>
                <Button variant="contained" fullWidth onClick={addItem}>
                  Add
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
        <Grid item xs={12} md={8}>
          <QuotationTable data={dataItems} deleteByIndex={deleteByIndex} clearItems={clearItems} />
        </Grid>
      </Grid>
    </Container>
  );
}

export default App;