# Drug Monitor App - Upgraded Version

## Description
A drug management application upgraded with validation features, error handling, and smart drug purchasing functionality.

## Upgraded Features

### 1. Validation Middleware
- **Drug Name**: Must be at least 6 characters long
- **Dosage**: Must follow format `XX-morning, XX-afternoon, XX-night` (e.g., 1-morning, 2-afternoon, 1-night)
- **Tablets per Card**: Must be greater than 1000
- **Tablets per Pack**: Must be greater than 0
- **Tablets per Day**: Must be greater than 0 and less than 90

### 2. Error Handling
- User-friendly error page
- Validation and database error handling
- English error messages

### 3. Advanced Purchase Function
- Dynamic calculation based on user input days
- Cost summary display
- Drug price estimation
- User-friendly interface

### 4. UI Improvements
- English notifications
- Responsive interface
- Enhanced styling

## Installation and Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure database:**
   - Copy `.env.example` file to `.env`
   - Update `MONGO_STR` with your MongoDB connection string

3. **Run application:**
   ```bash
   npm start
   ```

4. **Access application:**
   - Open browser and visit `http://localhost:3100`

## Project Structure

```
drug-monitor-master/
├── server/
│   ├── controller/
│   │   └── controller.js          # Xử lý CRUD operations
│   ├── database/
│   │   └── connect.js             # Kết nối MongoDB
│   ├── middleware/
│   │   ├── validation.js          # Validation middleware
│   │   └── errorHandler.js        # Error handling middleware
│   ├── model/
│   │   └── model.js               # Mongoose schema
│   ├── routes/
│   │   └── routes.js              # API routes
│   └── services/
│       └── render.js              # Render services
├── views/
│   ├── add_drug.ejs               # Add drug form
│   ├── manage.ejs                 # Manage drugs
│   ├── update_drug.ejs            # Update drug form
│   ├── purchase.ejs               # Calculate drug purchase
│   ├── dosage.ejs                 # Check dosage
│   ├── error.ejs                  # Error page
│   └── includes/
│       ├── _header.ejs            # Header
│       └── _footer.ejs            # Footer
├── assets/
│   ├── css/
│   │   └── style.css              # Styles
│   └── js/
│       └── main.js                # Main JavaScript
├── .env.example                   # Configuration template file
└── server.js                      # Entry point
```

## API Endpoints

- `GET /` - Home page
- `GET /manage` - Manage drugs
- `GET /add-drug` - Add drug form
- `GET /update-drug?id=<id>` - Update drug form
- `GET /purchase` - Calculate drug purchase
- `GET /dosage` - Check dosage
- `POST /api/drugs` - Create new drug
- `GET /api/drugs` - Get drugs list
- `PUT /api/drugs/:id` - Update drug
- `DELETE /api/drugs/:id` - Delete drug

## Key Improvements

1. **Strong Validation**: Ensures input data validity
2. **Comprehensive Error Handling**: User-friendly error handling
3. **Smart Drug Purchase Function**: Calculate cost and quantity needed
4. **English Interface**: Easy to use for English users
5. **Better Code Structure**: Separated middleware, validation and error handling

## Notes

- Ensure MongoDB is running before starting the application
- Check `.env` file has correct connection string configuration
- Use correct dosage format: `XX-morning, XX-afternoon, XX-night`
