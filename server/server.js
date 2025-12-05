const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // Allow requests from React Frontend
app.use(express.json()); // Parse JSON request bodies

// --- MOCK DATABASE (In-Memory) ---
// In a production environment, this would be replaced by a real DB (PostgreSQL/MongoDB)

let customers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Premium' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Basic' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Admin' },
];

let orders = [
  { id: 101, product: 'Nike Air Max', customer: 'John Doe', date: '2023-10-01', amount: 120.00, status: 'Completed' },
  { id: 102, product: 'Adidas Ultraboost', customer: 'Jane Smith', date: '2023-10-02', amount: 180.00, status: 'Pending' },
  { id: 103, product: 'Puma T-Shirt', customer: 'Bob Johnson', date: '2023-10-03', amount: 25.00, status: 'Failed' },
];

// --- DASHBOARD ANALYTICS ENDPOINT ---
// This is the "brain" that calculates stats for the Overview page
app.get('/api/dashboard/stats', (req, res) => {
  // 1. Calculate Total Revenue (Sum of 'Completed' orders)
  const totalRevenue = orders
    .filter(order => order.status === 'Completed')
    .reduce((sum, order) => sum + order.amount, 0);
  
  // 2. Count Active Users (Dynamic calculation based on array length)
  const activeUsers = customers.length;

  // 3. Count Total Sales (Total number of orders)
  const totalSales = orders.length;

  res.json({
    revenue: totalRevenue,
    activeUsers: activeUsers,
    sales: totalSales
  });
});

// --- CUSTOMERS ENDPOINTS ---

// Get all customers
app.get('/api/customers', (req, res) => {
  res.status(200).json(customers);
});

// Add new customer
app.post('/api/customers', (req, res) => {
  const { name, email, role } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ message: 'Name and Email are required' });
  }

  const newCustomer = {
    id: Date.now(), // Generate unique ID based on timestamp
    name,
    email,
    role: role || 'Basic'
  };

  customers.push(newCustomer);
  
  // Return the created customer so Frontend can update optimistic UI if needed
  res.status(201).json(newCustomer);
});

// Delete customer
app.delete('/api/customers/:id', (req, res) => {
  const customerId = parseInt(req.params.id);
  const initialLength = customers.length;

  customers = customers.filter(c => c.id !== customerId);

  if (customers.length === initialLength) {
    return res.status(404).json({ message: 'Customer not found' });
  }

  res.status(200).json({ message: 'Customer deleted successfully' });
});

// --- ORDERS ENDPOINTS ---

// Get all orders
app.get('/api/orders', (req, res) => {
  // Format currency for display if needed, but sending raw data is better practice
  const formattedOrders = orders.map(order => ({
    ...order,
    amount: `$${order.amount.toFixed(2)}` // Convert number to string for Frontend display
  }));
  res.json(formattedOrders);
});

// Create new order
app.post('/api/orders', (req, res) => {
  const { product, customer, amount } = req.body;

  // Basic validation
  // Note: amount comes as string from frontend input, we convert to float
  const parsedAmount = parseFloat(amount.replace('$', '')) || 0; 

  const newOrder = {
    id: Math.floor(Math.random() * 10000),
    product,
    customer,
    date: new Date().toISOString().split('T')[0],
    amount: parsedAmount,
    status: 'Pending'
  };

  orders.unshift(newOrder); // Add to beginning of array
  res.status(201).json(newOrder);
});

// --- SERVER START ---
app.listen(PORT, () => {
  console.log(`Backend Server running on http://localhost:${PORT}`);
});