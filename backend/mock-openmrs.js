const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Basic auth middleware for mock OpenMRS
const basicAuth = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Basic ')) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  
  const credentials = Buffer.from(auth.split(' ')[1], 'base64').toString();
  const [username, password] = credentials.split(':');
  
  if (username === 'admin' && password === 'Admin123') {
    next();
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
};

// Mock patient data
const mockPatients = {
  '1': {
    uuid: 'patient-uuid-1',
    display: 'John Doe - M - 30 years',
    person: {
      display: 'John Doe',
      gender: 'M',
      age: 30,
      birthdate: '1994-01-15'
    },
    identifiers: [
      {
        identifier: 'PAT001',
        identifierType: { display: 'Patient ID' }
      }
    ]
  },
  '2': {
    uuid: 'patient-uuid-2',
    display: 'Jane Smith - F - 25 years',
    person: {
      display: 'Jane Smith',
      gender: 'F',
      age: 25,
      birthdate: '1999-03-22'
    },
    identifiers: [
      {
        identifier: 'PAT002',
        identifierType: { display: 'Patient ID' }
      }
    ]
  }
};

// Mock observations (prescriptions)
const mockObservations = {
  'patient-uuid-1': [
    {
      uuid: 'obs-1',
      display: 'Medication: Paracetamol 500mg',
      concept: { display: 'Medication' },
      value: 'Paracetamol 500mg - Take twice daily',
      obsDatetime: '2025-01-20T10:00:00.000+0000'
    },
    {
      uuid: 'obs-2',
      display: 'Diagnosis: Fever',
      concept: { display: 'Diagnosis' },
      value: 'Fever',
      obsDatetime: '2025-01-20T10:00:00.000+0000'
    }
  ],
  'patient-uuid-2': [
    {
      uuid: 'obs-3',
      display: 'Medication: Ibuprofen 400mg',
      concept: { display: 'Medication' },
      value: 'Ibuprofen 400mg - Take as needed',
      obsDatetime: '2025-01-25T14:30:00.000+0000'
    }
  ]
};

// Mock lab orders
const mockLabOrders = {
  'patient-uuid-1': [
    {
      uuid: 'lab-order-1',
      testName: 'Complete Blood Count (CBC)',
      testType: 'Hematology',
      reason: 'Routine checkup for fever',
      status: 'Pending',
      dateOrdered: '2025-01-20T10:00:00.000+0000'
    },
    {
      uuid: 'lab-order-2',
      testName: 'Blood Sugar (Fasting)',
      testType: 'Biochemistry',
      reason: 'Monitor glucose levels',
      status: 'Completed',
      dateOrdered: '2025-01-20T10:00:00.000+0000'
    }
  ],
  'patient-uuid-2': [
    {
      uuid: 'lab-order-3',
      testName: 'Liver Function Test (LFT)',
      testType: 'Biochemistry',
      reason: 'Check liver health',
      status: 'In Progress',
      dateOrdered: '2025-01-25T14:30:00.000+0000'
    },
    {
      uuid: 'lab-order-4',
      testName: 'Urine Analysis',
      testType: 'Microbiology',
      reason: 'Routine screening',
      status: 'Completed',
      dateOrdered: '2025-01-25T14:30:00.000+0000'
    }
  ]
};

// Routes
app.get('/openmrs/ws/rest/v1/patient/:patientId', basicAuth, (req, res) => {
  const { patientId } = req.params;
  const patient = mockPatients[patientId];
  
  if (!patient) {
    return res.status(404).json({ error: 'Patient not found' });
  }
  
  res.json(patient);
});

app.get('/openmrs/ws/rest/v1/obs', basicAuth, (req, res) => {
  const { patient } = req.query;
  const observations = mockObservations[patient] || [];
  
  res.json({
    results: observations
  });
});

app.get('/openmrs/ws/rest/v1/order', basicAuth, (req, res) => {
  const { patient, orderType } = req.query;
  
  // If requesting lab orders specifically
  if (orderType === 'laborder') {
    const labOrders = mockLabOrders[patient] || [];
    res.json({
      results: labOrders
    });
  } else {
    // Return empty for other order types
    res.json({
      results: []
    });
  }
});

// Health check
app.get('/openmrs/ws/rest/v1/session', basicAuth, (req, res) => {
  res.json({
    sessionId: 'mock-session-id',
    authenticated: true,
    user: {
      uuid: 'admin-uuid',
      display: 'admin'
    }
  });
});

const PORT = 8050;
app.listen(PORT, () => {
  console.log(`Mock OpenMRS server running on port ${PORT}`);
  console.log('Available test patients:');
  console.log('- Patient ID: 1 (John Doe)');
  console.log('- Patient ID: 2 (Jane Smith)');
});
