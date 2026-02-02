# Rentigo - Hotel & Property Rental Management Web Application

A full-stack web application for property rental management built with **Node.js**, **Express**, **MongoDB**, and **EJS**. Rentigo allows users to browse properties, make bookings, and manage listings with features for both guests and hotel owners.


🌐 **Live Demo:** https://rentigo.onrender.com/listings


## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Database Models](#database-models)
- [Authentication](#authentication)
- [File Upload](#file-upload)

---

## ✨ Features

### For Guests
- **User Registration & Login** - Secure authentication using Passport.js
- **Browse Listings** - Search and filter properties by name, location, category, and price
- **Advanced Filtering**
  - Search by title, location, or country
  - Filter by category (Trending, Rooms, Mountains, Camping, etc.)
  - Sort by price (Low to High, High to Low)
- **Booking Management** - Book properties with check-in/check-out dates
- **View Bookings** - Track personal bookings and their status
- **Reviews & Ratings** - Leave reviews and ratings for properties
- **Profile Management** - Manage account and booking history

### For Hotel Owners
- **Create Listings** - Add new properties with details and images
- **Manage Listings** - Edit, update, and delete properties
- **View My Listings** - Dashboard of all created properties
- **Booking Management** - View and manage bookings for your properties
- **Geolocation** - Automatically fetch coordinates for property locations
- **Image Management** - Upload property images to Cloudinary

### General
- **Responsive Design** - Mobile-friendly interface with CSS styling
- **Flash Notifications** - Real-time user feedback for actions
- **Error Handling** - Comprehensive error handling and validation
- **Session Management** - Secure session handling with MongoDB store
- **Interactive Maps** - Property location visualization

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Runtime** | Node.js v22.20.0 |
| **Web Framework** | Express.js v5.2.1 |
| **Template Engine** | EJS v3.1.10 with EJS-Mate v4.0.0 |
| **Database** | MongoDB with Mongoose v9.1.1 |
| **Authentication** | Passport.js v0.7.0 with Local Strategy |
| **Session Management** | Express-Session v1.18.2 with MongoDB Store |
| **Validation** | Joi v18.0.2 |
| **File Upload** | Multer v2.0.2 with Cloudinary Storage |
| **Image Processing** | Cloudinary v1.41.3 |
| **Geolocation** | Node-Geocoder v4.4.1 |
| **HTTP Methods** | Method-Override v3.0.0 |
| **Environment Config** | Dotenv v17.2.3 |

---

## 📁 Project Structure

```
major-project/
├── app.js                          # Main application entry point
├── package.json                    # Project dependencies
├── cloudConfig.js                  # Cloudinary configuration
├── middleware.js                   # Custom middleware functions
├── schema.js                       # Joi validation schemas
│
├── models/                         # Database models
│   ├── listing.js                  # Property listing model
│   ├── user.js                     # User authentication model
│   ├── booking.js                  # Booking/reservation model
│   └── review.js                   # Review and rating model
│
├── controllers/                    # Business logic
│   ├── listings.js                 # Listing operations
│   ├── users.js                    # User authentication
│   ├── bookings.js                 # Booking operations
│   └── reviews.js                  # Review operations
│
├── routes/                         # API endpoint definitions
│   ├── listing.js                  # Listing routes
│   ├── user.js                     # User auth routes
│   ├── bookings.js                 # Booking routes
│   ├── review.js                   # Review routes
│   └── legal.js                    # Privacy/Terms routes
│
├── views/                          # EJS templates
│   ├── layouts/
│   │   └── boilerplate.ejs        # Main layout template
│   ├── includes/
│   │   ├── navbar.ejs             # Navigation bar
│   │   ├── footer.ejs             # Footer
│   │   └── flash.ejs              # Flash messages
│   ├── listings/
│   │   ├── index.ejs              # All listings page
│   │   ├── show.ejs               # Single listing details
│   │   ├── new.ejs                # Create listing form
│   │   ├── edit.ejs               # Edit listing form
│   │   └── myListings.ejs         # User's listings
│   ├── users/
│   │   ├── login.ejs              # Login form
│   │   └── signup.ejs             # Signup form
│   ├── booking/
│   │   ├── book.ejs               # Booking form
│   │   ├── userBooking.ejs        # User bookings view
│   │   └── owerBooking.ejs        # Owner bookings view
│   ├── legal/
│   │   ├── privacy.ejs            # Privacy policy
│   │   └── term.ejs               # Terms of service
│   └── error.ejs                  # Error page template
│
├── public/                         # Static files
│   ├── css/
│   │   ├── style.css              # Main stylesheet
│   │   └── rating.css             # Rating component styles
│   ├── js/
│   │   ├── script.js              # Client-side scripts
│   │   └── map.js                 # Map integration
│   └── logo/                      # Logo and branding
│
├── utils/                          # Utility functions
│   ├── ExpressError.js            # Custom error class
│   └── wrapAsync.js               # Async error wrapper
│
└── init/                          # Database seeding
    └── index.js                   # Initial data setup
```

---

## 📦 Installation

### Prerequisites
- Node.js v22.20.0
- MongoDB Atlas account
- Cloudinary account
- OpenCage Geocoding API key

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd major-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment variables**
   Create a `.env` file in the root directory:
   ```env
   NODE_ENV=development
   ATLASDB_URL=mongodb+srv://username:password@cluster.mongodb.net/database
   SECRET=your-session-secret-key
   CLOUD_NAME=your-cloudinary-name
   CLOUD_API_KEY=your-cloudinary-api-key
   CLOUD_API_SECRET=your-cloudinary-api-secret
   OPENCAGE_API_KEY=your-opencage-api-key
   ```

4. **Start the application**
   ```bash
   node app.js
   ```

   The app will be available at `http://localhost:8080` (or your configured port)

---

## ⚙️ Configuration

### Cloudinary Setup
The `cloudConfig.js` file configures image upload storage:
- Cloud folder: `Rentigo`
- Allowed formats: PNG, JPG, JPEG
- Images are stored in Cloudinary with automatic URL generation

### Geocoding Setup
Properties are automatically geocoded to get latitude/longitude coordinates using the OpenCage API for map display.

### Session Management
- Sessions stored in MongoDB
- 7-day expiration
- HttpOnly cookies for security
- 24-hour session reset

---

## 🚀 Usage

### User Workflows

#### 1. **Sign Up as Guest**
- Navigate to `/signup`
- Enter username, email, password
- Select role: "guest"
- Automatically logged in after signup

#### 2. **Sign Up as Hotel Owner**
- Navigate to `/signup`
- Enter username, email, password
- Select role: "hotel-owner"
- Access to listing management features

#### 3. **Browse Properties**
- Visit `/listings`
- Use search bar to find properties by name/location/country
- Filter by category (Trending, Rooms, Mountains, etc.)
- Sort by price (low-to-high or high-to-low)
- Click on a property to view details

#### 4. **Create a Listing** (Hotel Owners)
- Click "Create Listing"
- Fill in property details:
  - Title, description, location, country
  - Price per night
  - Category
  - Upload image
- Submit to create listing

#### 5. **Book a Property** (Guests)
- View property details
- Click "Book Now"
- Select check-in and check-out dates
- System checks for date conflicts
- Confirm booking
- View booking in "My Bookings"

#### 6. **Leave a Review**
- After viewing a property
- Click "Add Review"
- Rate 1-5 stars
- Write comment
- Submit review

### Admin Functions

#### Manage Listings
- Navigate to `/mylistings`
- Edit: Click edit button, modify details
- Delete: Click delete button to remove listing
- View: See all bookings for your listings

---

## 🔌 API Endpoints

### Listings
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/listings` | Get all listings with filters | No |
| POST | `/listings` | Create new listing | Yes |
| GET | `/listings/new` | Render create form | Yes |
| GET | `/listings/:id` | View listing details | No |
| GET | `/listings/:id/edit` | Render edit form | Yes* |
| PUT | `/listings/:id` | Update listing | Yes* |
| DELETE | `/listings/:id` | Delete listing | Yes* |
| GET | `/listings/mylistings` | View user's listings | Yes** |

*Owner only, **Hotel-owner role only

### Bookings
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/listings/:id/book` | Render booking form | Yes |
| POST | `/listings/:id/book` | Create booking | Yes |
| GET | `/mybookings` | View user bookings | Yes |
| GET | `/owner/bookings` | View owner's bookings | Yes** |

### Users
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/signup` | Render signup form | No |
| POST | `/signup` | Create user account | No |
| GET | `/login` | Render login form | No |
| POST | `/login` | Authenticate user | No |
| GET | `/logout` | Logout user | Yes |

### Reviews
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/listings/:id/reviews` | Create review | Yes |
| DELETE | `/listings/:id/reviews/:id` | Delete review | Yes* |

*Author only

### Legal
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/privacy` | Privacy policy |
| GET | `/terms` | Terms of service |

---

## 🗄️ Database Models

### User Model
```javascript
{
  username: String (unique, from Passport.js),
  email: String (required),
  password: String (hashed, from Passport.js),
  role: String (enum: "guest" | "hotel-owner")
}
```

### Listing Model
```javascript
{
  title: String,
  description: String,
  image: {
    filename: String,
    url: String
  },
  price: Number,
  location: String,
  country: String,
  coordinates: {
    latitude: Number,
    longitude: Number
  },
  category: String (enum: multiple categories),
  owner: ObjectId (ref: User),
  reviews: [ObjectId] (ref: Review),
  bookings: [ObjectId] (ref: Booking),
  createdAt: Date
}
```

### Booking Model
```javascript
{
  listing: ObjectId (ref: Listing, required),
  user: ObjectId (ref: User, required),
  checkIn: Date (required),
  checkOut: Date (required),
  totalPrice: Number (required),
  status: String (enum: "confirmed" | "cancelled" | "pending"),
  createdAt: Date
}
```

### Review Model
```javascript
{
  comment: String,
  rating: Number (min: 1, max: 5),
  author: ObjectId (ref: User),
  createdAt: Date
}
```

---

## 🔐 Authentication

### Passport.js Configuration
- **Strategy**: Local (username/password)
- **Session Handling**: Serialize/deserialize user objects
- **Session Storage**: MongoDB (7-day expiration)

### Middleware
- `isLoggedIn`: Requires user to be authenticated
- `isOwner`: Requires user to be listing owner
- `validationListing`: Validates listing data with Joi
- `validationReview`: Validates review data with Joi

---

## 📸 File Upload

### Multer Configuration
- Storage: Cloudinary via `multer-storage-cloudinary`
- Folder: `Rentigo`
- Allowed formats: PNG, JPG, JPEG
- Field name: `listing[image]`

### Image Storage
Images are stored in Cloudinary with direct URLs provided in responses for client-side rendering.

---

## 🎨 Frontend Features

### Responsive Design
- Mobile-first approach
- CSS Grid and Flexbox layouts
- Media queries for different screen sizes

### Interactive Components
- Rating system (1-5 stars)
- Dynamic search filters
- Date picker for bookings
- Interactive maps for property locations

### User Feedback
- Flash messages for success/error
- Form validation
- Loading indicators
- Toast notifications

---

## 🐛 Error Handling

### Custom Error Class
`ExpressError.js` - Creates standardized error responses with status codes and messages

### Async Error Wrapper
`wrapAsync.js` - Wraps async route handlers to catch and forward errors to middleware

### Validation
Joi schemas validate:
- Listing data (title, price, location, category)
- Review data (rating 1-5, comment)

---

## 🔄 Workflow Example

1. User signs up as hotel-owner
2. Creates new listing with images (uploaded to Cloudinary)
3. Location automatically geocoded
4. Guest searches and filters listings
5. Guest books property with date selection
6. System checks for date conflicts
7. Booking confirmed and stored
8. Guest can leave review after visit
9. Hotel owner manages bookings and listings

---

## 📝 Environment Variables

```env
# Database
ATLASDB_URL=mongodb+srv://user:pass@cluster.mongodb.net/db

# Session
SECRET=your-secret-key

# Cloudinary (Image Upload)
CLOUD_NAME=your-cloud-name
CLOUD_API_KEY=your-api-key
CLOUD_API_SECRET=your-api-secret

# Geolocation
OPENCAGE_API_KEY=your-geocoding-api-key

# Environment
NODE_ENV=development|production
```

---

## 📱 Supported Categories

- Trending
- Rooms
- Iconic Cities
- Mountains
- Camping
- Farms
- Castles
- Arctic
- Domes
- Boats

---

## 🤝 Contributing

To contribute to this project:
1. Create a feature branch
2. Make your changes
3. Submit a pull request

---

## 📄 License

This project is licensed under the ISC License.

---

## 📧 Support

For issues or questions, please open an issue in the repository.

---

**Version**: 1.0.0  
**Last Updated**: January 2026  
**Author**: Prem Talokar
