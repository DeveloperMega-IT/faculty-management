# Assessment Management System

**Note:** This README file should be in the root directory of the project, but due to limitations of the environment, it has been created in the `backend` directory.

This is a full-stack web application with user authentication and a PDF report generation system. The system can generate different types of reports from pre-existing assessment data without requiring code modifications for new assessment types.

## Setup and Installation

### Backend

1.  Navigate to the `backend` directory: `cd backend`
2.  Install dependencies: `npm install`
3.  Create a `.env` file in the `backend` directory with the following content:
    ```
    JWT_SECRET=your_jwt_secret
    MONGO_URI=your_mongo_db_uri
    ```
4.  Start the server: `npm start`

### Frontend

1.  Navigate to the `frontend/faculty-management-frontend` directory: `cd frontend/faculty-management-frontend`
2.  Install dependencies: `npm install`
3.  Start the client: `npm start`

## Configuration System Design

The core of the report generation system is the `backend/reportConfig.js` file. This file defines the structure of the reports for different assessment types.

### Adding a New Assessment Type

To add a new assessment type, you need to add a new entry to the `reportConfig` object. The key should be the `assessment_id` of the new assessment type.

**Example:**

```javascript
// backend/reportConfig.js
const reportConfig = {
  // ... existing assessment types
  new_assessment_type: {
    title: 'New Assessment Type',
    sections: [
      // ... sections for the new assessment type
    ],
  },
};
```

### Modifying Data Field Mappings

The `path` and `path2` properties in the field objects define the mapping to the data in `backend/data.js`. You can use dot notation to access nested properties. For arrays, you can use bracket notation (e.g., `exercises[0]`).

**Example:**

```javascript
// backend/reportConfig.js
{
  label: 'Heart Rate',
  path: 'vitalsMap.vitals.heart_rate', // maps to data.vitalsMap.vitals.heart_rate
  unit: 'bpm',
}
```

### Updating Classification Ranges

The current implementation does not include value classification, but it can be easily extended. You could add a `ranges` property to the field objects in `reportConfig.js` and then use a function to determine the classification based on the value.

**Example:**

```javascript
// backend/reportConfig.js
{
  label: 'BMI',
  path: 'bodyCompositionData.BMI',
  ranges: [
    { classification: 'Underweight', min: 0, max: 18.5 },
    { classification: 'Normal', min: 18.5, max: 24.9 },
    { classification: 'Overweight', min: 25, max: 29.9 },
    { classification: 'Obese', min: 30, max: Infinity },
  ],
}
```

You would then need to update the report generation logic in `backend/routes/reportRoutes.js` to use this new `ranges` property.
