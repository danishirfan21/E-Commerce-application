# Production-Grade E-Commerce Application

A complete full-stack e-commerce application built with Laravel (Backend API) and React + TypeScript (Frontend SPA).

## Technology Stack

### Backend
- **PHP 8.2+**
- **Laravel 11.x** (Latest LTS)
- **MySQL 8.0+** with InnoDB, Foreign Keys, and Indexing
- **Laravel Sanctum** for API authentication
- **Stripe** for payment processing (Sandbox mode)
- **Queue System** for background jobs (emails)
- **Architecture**: MVC + Services + Repository pattern
- **Testing**: PHPUnit (Feature + Unit tests)

### Frontend
- **React 18+**
- **TypeScript**
- **Vite** as build tool
- **React Router** for routing
- **Zustand** for state management
- **Axios** for API calls
- **TailwindCSS** for styling
- **Stripe Elements** for payment UI
- **React Hot Toast** for notifications
- **Vitest** for testing

## Features

### Customer Features
- User registration and authentication
- Product browsing with search and category filters
- Product details view
- Shopping cart management
- Secure checkout with Stripe payment
- Order history and tracking
- Address management
- Email order confirmations

### Admin Features
- Admin dashboard
- Product management (CRUD operations)
- Category management
- Order management with status updates
- View all customer orders

### Technical Features
- JWT/Sanctum token-based authentication
- Protected routes (frontend & backend)
- Database transactions for order processing
- Row-level locking to prevent overselling
- Stock quantity management
- API Resources for clean JSON responses
- Image upload support
- Email notifications via queue
- Comprehensive test coverage
- Database seeding with sample data

## Prerequisites

Before you begin, ensure you have the following installed:
- **PHP 8.2 or higher**
- **Composer** (PHP dependency manager)
- **Node.js 18+** and **npm** (or yarn)
- **MySQL 8.0+**
- **Git**

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd E-Commerce application
```

### 2. Backend Setup (Laravel API)

#### Step 1: Install Dependencies

```bash
cd backend
composer install
```

#### Step 2: Environment Configuration

```bash
# Copy the example environment file
copy .env.example .env
```

Edit `.env` file and configure the following:

```env
# Application
APP_NAME="E-Commerce API"
APP_URL=http://localhost:8000

# Database
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ecommerce
DB_USERNAME=root
DB_PASSWORD=your_password

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173

# Stripe (Get these from https://dashboard.stripe.com/test/apikeys)
STRIPE_KEY=pk_test_your_publishable_key
STRIPE_SECRET=sk_test_your_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Mail Configuration (Optional - for queue emails)
MAIL_MAILER=log
# For production, use SMTP:
# MAIL_MAILER=smtp
# MAIL_HOST=smtp.mailtrap.io
# MAIL_PORT=2525
# MAIL_USERNAME=your_username
# MAIL_PASSWORD=your_password

# Queue
QUEUE_CONNECTION=database
```

#### Step 3: Generate Application Key

```bash
php artisan key:generate
```

#### Step 4: Create Database

Create a MySQL database named `ecommerce` (or whatever you specified in `.env`):

```sql
CREATE DATABASE ecommerce CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

For testing, also create a test database:

```sql
CREATE DATABASE ecommerce_test CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### Step 5: Run Migrations

```bash
php artisan migrate
```

#### Step 6: Seed Database with Sample Data

```bash
php artisan db:seed
```

This will create:
- **Admin user**: admin@ecommerce.test / password
- **Demo customers**: john@example.com / password
- **6 categories**
- **15+ sample products**

#### Step 7: Create Storage Link

```bash
php artisan storage:link
```

#### Step 8: Start the Development Server

```bash
php artisan serve
```

The API will be available at `http://localhost:8000`

#### Step 9: Start Queue Worker (For Email Processing)

Open a new terminal and run:

```bash
php artisan queue:work
```

### 3. Frontend Setup (React + Vite)

#### Step 1: Install Dependencies

```bash
cd frontend
npm install
```

#### Step 2: Environment Configuration

```bash
# Copy the example environment file
copy .env.example .env
```

Edit `.env` file:

```env
VITE_API_URL=http://localhost:8000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
```

#### Step 3: Start Development Server

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Running the Application

1. **Start Backend**:
   ```bash
   cd backend
   php artisan serve
   ```

2. **Start Queue Worker** (in a separate terminal):
   ```bash
   cd backend
   php artisan queue:work
   ```

3. **Start Frontend** (in a separate terminal):
   ```bash
   cd frontend
   npm run dev
   ```

4. **Access the Application**:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000

## Default Credentials

### Admin Account
- **Email**: admin@ecommerce.test
- **Password**: password

### Customer Account
- **Email**: john@example.com
- **Password**: password

## Testing Stripe Payments

Use these test card numbers in the checkout:

- **Success**: 4242 4242 4242 4242
- **Requires Authentication**: 4000 0025 0000 3155
- **Declined**: 4000 0000 0000 9995

Use any future expiration date and any 3-digit CVC.

## Running Tests

### Backend Tests

```bash
cd backend

# Run all tests
php artisan test

# Run specific test suite
php artisan test --testsuite=Feature
php artisan test --testsuite=Unit

# Run with coverage (requires Xdebug)
php artisan test --coverage
```

### Frontend Tests

```bash
cd frontend

# Run tests
npm test

# Run tests with UI
npm run test:ui

# Run tests in watch mode
npm test -- --watch
```

## API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login
- `POST /api/logout` - Logout (requires auth)
- `GET /api/me` - Get current user (requires auth)

### Products
- `GET /api/products` - List all products (with filters)
- `GET /api/products/{slug}` - Get single product

### Categories
- `GET /api/categories` - List all categories
- `GET /api/categories/{slug}` - Get single category

### Cart (Requires Authentication)
- `GET /api/cart` - Get user's cart
- `POST /api/cart/items` - Add item to cart
- `PUT /api/cart/items/{id}` - Update cart item
- `DELETE /api/cart/items/{id}` - Remove cart item
- `DELETE /api/cart` - Clear cart

### Orders (Requires Authentication)
- `GET /api/orders` - List user's orders
- `GET /api/orders/{id}` - Get single order
- `POST /api/orders` - Create order from cart

### Payments (Requires Authentication)
- `POST /api/orders/{id}/payment-intent` - Create Stripe payment intent
- `POST /api/payments/confirm` - Confirm payment

### Admin Endpoints (Requires Admin Role)
- `GET /api/admin/products` - List all products
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/{id}` - Update product
- `DELETE /api/admin/products/{id}` - Delete product
- `GET /api/admin/categories` - List all categories
- `POST /api/admin/categories` - Create category
- `PUT /api/admin/categories/{id}` - Update category
- `DELETE /api/admin/categories/{id}` - Delete category
- `GET /api/admin/orders` - List all orders
- `PUT /api/admin/orders/{id}/status` - Update order status

## Project Structure

### Backend Structure
```
backend/
├── app/
│   ├── Events/              # Event classes (OrderCreated)
│   ├── Http/
│   │   ├── Controllers/Api/ # API controllers
│   │   ├── Middleware/      # Custom middleware
│   │   └── Resources/       # API resources for JSON transformation
│   ├── Jobs/                # Queue jobs (SendOrderConfirmationJob)
│   ├── Listeners/           # Event listeners
│   ├── Mail/                # Mailable classes
│   ├── Models/              # Eloquent models
│   ├── Providers/           # Service providers
│   └── Services/            # Business logic services
├── config/                  # Configuration files
├── database/
│   ├── factories/           # Model factories
│   ├── migrations/          # Database migrations
│   └── seeders/             # Database seeders
├── resources/
│   └── views/emails/        # Email templates
├── routes/
│   └── api.php              # API routes
└── tests/
    ├── Feature/             # Feature tests
    └── Unit/                # Unit tests
```

### Frontend Structure
```
frontend/
├── public/                  # Static assets
├── src/
│   ├── components/          # Reusable components
│   │   ├── Layout/          # Layout components (Navbar, Footer)
│   │   ├── Loading.tsx
│   │   ├── ProductCard.tsx
│   │   └── ProtectedRoute.tsx
│   ├── lib/                 # Libraries and utilities
│   │   └── axios.ts         # Axios instance with interceptors
│   ├── pages/               # Page components
│   │   ├── admin/           # Admin pages
│   │   └── ...              # Customer pages
│   ├── services/            # API service layer
│   │   └── api.ts
│   ├── store/               # Zustand stores
│   │   ├── authStore.ts
│   │   └── cartStore.ts
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   ├── App.tsx              # Main app component with routing
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles
├── .env.example
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Key Implementation Details

### Database Optimizations
- **Foreign Keys**: All relationships enforced with foreign key constraints
- **Indexes**: Added on frequently queried columns (email, slug, sku, status, etc.)
- **Composite Indexes**: For complex queries (e.g., `[category_id, is_active]`)
- **Row-Level Locking**: Used in order creation to prevent race conditions

### Security Features
- **Authentication**: Sanctum token-based auth with HTTP-only cookies
- **Authorization**: Middleware for admin-only routes
- **CSRF Protection**: Built-in Laravel CSRF protection
- **SQL Injection Prevention**: Eloquent ORM with parameter binding
- **XSS Prevention**: React's built-in XSS protection
- **Input Validation**: Server-side validation for all inputs

### Payment Integration
- **Stripe Elements**: Secure client-side card input
- **Payment Intents API**: PCI-compliant payment processing
- **Webhook Support**: Handle payment status updates
- **Error Handling**: Comprehensive error handling for failed payments

### Email System
- **Queue-Based**: Emails sent via background jobs
- **Event-Driven**: OrderCreated event triggers email job
- **Responsive Templates**: HTML email templates with Blade

### Error Handling
- **API Errors**: Consistent error responses with proper status codes
- **Frontend Toast**: User-friendly error messages
- **Validation Errors**: Detailed validation error messages

## Building for Production

### Backend

1. Set environment to production in `.env`:
```env
APP_ENV=production
APP_DEBUG=false
```

2. Optimize autoloader:
```bash
composer install --optimize-autoloader --no-dev
```

3. Cache configuration:
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Frontend

1. Build for production:
```bash
npm run build
```

2. The optimized files will be in the `dist/` directory

3. Serve with a web server (Nginx, Apache, etc.)

## Deployment Considerations

### Backend Deployment
- Use PHP 8.2+ with required extensions
- Configure web server (Nginx/Apache) to point to `public/` directory
- Set up SSL/TLS certificates
- Configure production database
- Set up queue worker as a system service (Supervisor recommended)
- Configure cron job for scheduled tasks:
  ```
  * * * * * cd /path-to-project && php artisan schedule:run >> /dev/null 2>&1
  ```
- Set up Stripe webhooks for production

### Frontend Deployment
- Build the frontend (`npm run build`)
- Deploy to CDN or static hosting (Netlify, Vercel, S3 + CloudFront)
- Configure environment variables for production API URL
- Enable HTTPS

## Troubleshooting

### Common Backend Issues

1. **Migration errors**:
   ```bash
   php artisan migrate:fresh --seed
   ```

2. **Permission errors**:
   ```bash
   chmod -R 775 storage bootstrap/cache
   ```

3. **Queue not processing**:
   - Make sure queue worker is running: `php artisan queue:work`
   - Check queue configuration in `.env`

### Common Frontend Issues

1. **API connection errors**:
   - Verify `VITE_API_URL` in `.env`
   - Check CORS configuration in backend

2. **Build errors**:
   ```bash
   rm -rf node_modules
   npm install
   npm run build
   ```

## License

This project is open-sourced software licensed under the MIT license.

## Support

For issues or questions:
1. Check this README
2. Review the code comments
3. Check Laravel documentation: https://laravel.com/docs
4. Check React documentation: https://react.dev

## Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write/update tests
5. Submit a pull request
