const express = require("express");
const axios = require("axios");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const authenticateToken = require("./auth/authMiddleware");
require("dotenv").config();

const app = express();

// Add request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

app.use(cors({
  origin: 'http://localhost:4200'
}));
app.use(express.json());

// Error handling middleware (must be after all other middleware and routes)
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error', details: err.message });
});

// Log environment variables
console.log('Environment Variables:');
console.log('OPENMRS_BASE_URL:', process.env.OPENMRS_BASE_URL);
console.log('OPENMRS_USER:', process.env.OPENMRS_USER ? '*****' : 'Not set');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? '*****' : 'Not set');

process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
NODE_TLS_REJECT_UNAUTHORIZED = 0;

// Use service account credentials from environment variables
const OPENMRS_BASE_URL = process.env.OPENMRS_BASE_URL;
const AUTH_HEADER = {
  auth: {
    username: process.env.OPENMRS_USER,
    password: process.env.OPENMRS_PASS,
  },
};

// Example: Hardcoded user list for demo
const USERS = [{ username: 'test', password: '1234' }];

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = USERS.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  const token = jwt.sign({ username }, process.env.JWT_SECRET, { expiresIn: "1h" });
  res.json({ token });
});

// Get patient prescription details (drug orders)
app.get("/prescriptions-by-name/:name", authenticateToken, async (req, res) => {
  const { name } = req.params;
  console.log(name);
  try {
    console.log(`Fetching prescriptions for patient: ${name}`);
    
    // First, try to find patient by name or UUID
    let patient;
    try {
      // Try as UUID first
      const patientRes = await axios.get(`${OPENMRS_BASE_URL}/patient/${name}?v=full`, AUTH_HEADER);
      patient = patientRes.data;
    } catch (patientErr) {
      // If UUID fails, try to search by name
      try {
        const searchRes = await axios.get(`${OPENMRS_BASE_URL}/patient?q=${name}&v=full`, AUTH_HEADER);
        console.log(searchRes.data);
        if (searchRes.data.results && searchRes.data.results.length > 0) {
          patient = searchRes.data.results[0];
        } else {
          return res.status(404).json({ error: "Patient not found" });
        }
      } catch (searchErr) {
        console.error('Error searching for patient:', searchErr.response?.data || searchErr.message);
        return res.status(404).json({ error: "Patient not found" });
      }
    }
    
    console.log(`Found patient: ${patient.display} (${patient.uuid})`);
    
    // Fetch drug orders for the patient
    const drugOrdersRes = await axios.get(
      `${OPENMRS_BASE_URL}/order?patient=${patient.uuid}&t=drugorder&v=full`,
      AUTH_HEADER
    );
    
    console.log(`Found ${drugOrdersRes.data.results.length} drug orders`);
    
    // Format the response to include relevant drug order details
    const prescriptions = drugOrdersRes.data.results.map(order => ({
      id: order.uuid,
      type: 'DRUG',
      name: order.drug?.display || order.concept?.display || 'Unknown Drug',
      date: order.dateActivated,
      status: order.fulfillerStatus || 'UNKNOWN',
      instructions: order.dosingInstructions?.dosingInstructions || 'Take as directed',
      dosage: order.dose,
      dosageUnits: order.doseUnits?.display,
      frequency: order.frequency?.display,
      route: order.route?.display
    }));

    res.json({ patient, prescriptions });
  } catch (err) {
    console.error('Error fetching prescriptions:', err.response?.data || err.message);
    res.status(500).json({ 
      error: "Failed to fetch prescriptions",
      details: err.response?.data?.error?.message || err.message
    });
  }
});

// Get patient lab orders
app.get("/lab-orders-by-name/:name", authenticateToken, async (req, res) => {
  const { name } = req.params;
  try {
    console.log(`Fetching lab orders for patient: ${name}`);
    
    // First, try to find patient by name or UUID
    let patient;
    try {
      // Try as UUID first
      const patientRes = await axios.get(`${OPENMRS_BASE_URL}/patient/${name}?v=full`, AUTH_HEADER);
      patient = patientRes.data;
    } catch (patientErr) {
      // If UUID fails, try to search by name
      try {
        const searchRes = await axios.get(`${OPENMRS_BASE_URL}/patient?q=${name}&v=full`, AUTH_HEADER);
        if (searchRes.data.results && searchRes.data.results.length > 0) {
          patient = searchRes.data.results[0];
        } else {
          return res.status(404).json({ error: "Patient not found" });
        }
      } catch (searchErr) {
        console.error('Error searching for patient:', searchErr.response?.data || searchErr.message);
        return res.status(404).json({ error: "Patient not found" });
      }
    }
    
    console.log(`Found patient: ${patient.display} (${patient.uuid})`);
    // Fetch lab orders for the patient
    // Fetch ALL orders for the patient, then filter by type in our code
    const allOrdersRes = await axios.get(
      `${OPENMRS_BASE_URL}/order?patient=${patient.uuid}&v=full`,
      AUTH_HEADER
    );

    console.log('Raw response for ALL orders from OpenMRS:', JSON.stringify(allOrdersRes.data, null, 2));

    // Filter for test orders only
    const testOrders = allOrdersRes.data.results.filter(order => order.type === 'testorder');

    console.log(`Found ${testOrders.length} lab orders after filtering.`);

    // Format the response to include relevant lab order details
    const labOrders = testOrders.map((order) => ({
      name: order.concept.display,
      orderNumber: order.orderNumber,
      date: new Date(order.dateActivated).toLocaleDateString(),
      provider: order.orderer.display,
      status: order.fulfillerStatus || 'UNKNOWN',
      instructions: order.instructions || 'N/A',
      urgency: order.urgency || 'ROUTINE',
    }));

    res.json({ patient, labOrders });
  } catch (err) {
    console.error('Error fetching lab orders:', err.response?.data || err.message);
    res.status(500).json({ 
      error: "Failed to fetch lab orders",
      details: err.response?.data?.error?.message || err.message
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));

