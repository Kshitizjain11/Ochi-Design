# Ochi Design React App

A modern, interactive React application built with Vite, showcasing Ochi's strategic presentation agency services. This app features a responsive design with smooth animations, eye-tracking effects, and a portfolio of featured projects.

## Features

- **Interactive Landing Page**: Animated text reveals with image integration.
- **About Section**: Detailed information about Ochi's services and approach.
- **Eye-Tracking Eyes Component**: Dynamic eyes that follow the mouse cursor.
- **Featured Projects**: Hover-animated project showcases with GSAP and Motion.
- **Marquee Scrolling**: Continuous scrolling text for branding.
- **Responsive Design**: Built with Tailwind CSS for mobile-first responsiveness.
- **Smooth Scrolling**: Integrated with Locomotive Scroll for enhanced navigation.

## Tech Stack

- **React 19**: For building the user interface.
- **Vite**: Fast build tool and development server.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **GSAP**: For advanced animations in the Featured section.
- **Motion (Framer Motion)**: For smooth animations and transitions.
- **Locomotive Scroll**: For smooth scrolling effects.
- **React Icons**: For icon components.

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd ochi
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173` to view the app.

### Available Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the app for production.
- `npm run preview`: Previews the production build.
- `npm run lint`: Runs ESLint for code linting.

## Project Structure

```
src/
├── Components/
│   ├── About.jsx          # About section component
│   ├── Cards.jsx          # Client cards display
│   ├── Eyes.jsx           # Interactive eyes component
│   ├── Featured.jsx       # Featured projects with animations
│   ├── Footer.jsx         # Footer with contact info
│   ├── LandingPage.jsx    # Main landing page
│   ├── Marquee.jsx        # Scrolling marquee text
│   └── Navbar.jsx         # Navigation bar
├── App.jsx                # Main app component
├── main.jsx               # Entry point
└── ...
```

## Components Overview

- **Navbar**: Fixed navigation with links to sections.
- **LandingPage**: Hero section with animated text and call-to-action.
- **Marquee**: Scrolling "We Are Ochi" text.
- **About**: Information about Ochi's services and approach.
- **Eyes**: Interactive component with eyes that track mouse movement.
- **Featured**: Showcase of projects with hover effects.
- **Cards**: Display of client logos and ratings.
- **Footer**: Contact information and links.

## Contributing

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

For more information, visit [Ochi Design](https://ochi.design) or contact us at hello@ochi.design.
