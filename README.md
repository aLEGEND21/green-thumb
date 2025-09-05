# Green Thumb 🌱

A modern, responsive e-commerce platform for plant enthusiasts built with Next.js 15, TypeScript, and Tailwind CSS. This project was developed for Arnav's App Team Carolina technical interview for the web development role (Fall 2025).

## 🚀 Features

### Core Functionality

- **Plant Catalog**: Browse and search through a comprehensive collection of plants using the Perenual API
- **Product Details**: Detailed plant information including care guides, watering instructions, and scientific data
- **Shopping Cart**: Full cart functionality with persistent storage, quantity management, and size selection
- **Responsive Design**: Mobile-first approach with seamless desktop and mobile experiences
- **Modern UI**: Clean, accessible interface built with Radix UI components and Tailwind CSS

### Technical Highlights

- **Server-Side Rendering**: Optimized performance with Next.js 15 App Router
- **Type Safety**: Full TypeScript implementation with comprehensive type definitions
- **State Management**: React Context for cart state with localStorage persistence
- **API Integration**: Real-time plant data from Perenual API with rate limiting awareness
- **Component Architecture**: Reusable UI components with proper separation of concerns

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **API**: Perenual Plant API
- **State Management**: React Context + localStorage
- **Development**: ESLint, Prettier, Turbopack

## 📁 Project Structure

```
green-thumb/
├── app/                    # Next.js App Router pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home/shop page
│   └── plant/             # Plant detail pages
│       └── page.tsx
├── components/            # Reusable UI components
│   ├── ui/               # Base UI components (Radix-based)
│   ├── footer.tsx        # Site footer
│   ├── navbar.tsx        # Navigation with cart integration
│   ├── page-header.tsx   # Page header component
│   └── shopping-cart.tsx # Cart sidebar component
├── lib/                  # Utility functions and contexts
│   ├── cart-context.tsx  # Cart state management
│   ├── font.ts          # Font configurations
│   ├── plant-actions.ts  # Server actions for API calls
│   └── utils.ts         # Utility functions
├── types/               # TypeScript type definitions
│   └── plant.ts        # Plant-related interfaces
└── public/             # Static assets
    └── *.json         # Local plant data files
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Perenual API key

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd green-thumb
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:

   ```env
   PERENUAL_API_KEY=your_perenual_api_key_here
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production with Turbopack
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Key Features Explained

### Plant Catalog (`/`)

- Displays plants from Perenual API in a responsive grid
- Filtering and sorting capabilities (UI implemented)
- Product cards with images, names, and pricing
- Direct navigation to individual plant pages

### Plant Details (`/plant?id={id}`)

- Comprehensive plant information including:
  - Multiple image gallery
  - Size selection (S/M/L) with dynamic pricing
  - Quantity selector
  - Add to cart functionality
  - Plant care information with accordion navigation
  - Watering guides from API
  - Recommended plants section

### Shopping Cart

- Persistent cart state using localStorage
- Real-time cart updates across the application
- Quantity management and item removal
- Size-based pricing
- Responsive sidebar design
- Cart item counter in navigation

### Responsive Design

- Mobile-first approach
- Collapsible navigation menu
- Adaptive grid layouts
- Touch-friendly interactions
- Optimized for all screen sizes

## 🔧 API Integration

The application integrates with the [Perenual API](https://perenual.com/) for plant data:

- **Species List**: Fetches plant catalog data
- **Plant Details**: Retrieves comprehensive plant information
- **Care Guides**: Gets watering and care instructions
- **Rate Limiting**: Monitors API usage and displays remaining requests

## 🎯 Technical Decisions

### Architecture

- **App Router**: Leverages Next.js 15's latest routing system for better performance
- **Server Actions**: Uses server-side functions for API calls to improve security and performance
- **TypeScript**: Comprehensive type safety throughout the application
- **Component Composition**: Modular, reusable components following React best practices

### State Management

- **React Context**: Simple, effective state management for cart functionality
- **localStorage**: Persistent cart state across browser sessions
- **Hydration Handling**: Proper SSR/client-side hydration for cart state

### Performance

- **Turbopack**: Fast development and build times
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic route-based code splitting
- **Server Components**: Reduced client-side JavaScript bundle

## 🚀 Deployment

The application is ready for deployment on platforms like:

- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Any Node.js hosting platform

### Environment Variables for Production

Ensure your production environment has:

```env
PERENUAL_API_KEY=your_production_api_key
```

## 🤝 Contributing

This project was created for a technical interview. For any questions or feedback, please reach out to the development team.

## 📄 License

This project is created for educational and interview purposes.

---

**Built with ❤️ for App Team Carolina by Arnav Murthi**
