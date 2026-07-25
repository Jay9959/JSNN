# TechNova - IT Company Website

A modern, premium IT company website built with React.js, Vite, Tailwind CSS, Framer Motion, and React Router. This is a frontend-only website with no backend, using static/demo data for all content.

## 🚀 Features

- **Modern Dark Theme** - Professional technology-focused design with glassmorphism cards
- **Smooth Animations** - Powered by Framer Motion for seamless interactions
- **Animated Gradient Backgrounds** - Futuristic visual effects
- **Responsive Design** - Fully responsive for desktop, tablet, and mobile
- **Premium Hover Effects** - Interactive elements with smooth transitions
- **Scroll Reveal Animations** - Elements animate as you scroll
- **React Router Navigation** - Smooth client-side routing
- **Contact Form** - Frontend form with validation and success notification

## 📄 Pages

1. **Home** - Hero section with animated background, company statistics
2. **About Us** - Company information, values, and features
3. **Services** - 8 service cards with animated hover effects
4. **Technologies** - Technology showcase with category tags
5. **Projects** - Portfolio with project cards and technology tags
6. **Contact** - Contact form with frontend validation

## 🛠️ Technologies Used

- **React.js** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **Lucide React** - Icon library

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm, yarn, or pnpm

### Setup

1. Navigate to the project directory:
```bash
cd it-company-website
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Build for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
it-company-website/
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Button.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Projects.jsx
│   │   ├── SectionTitle.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── Services.jsx
│   │   ├── Technologies.jsx
│   │   └── WhyChooseUs.jsx
│   ├── data/
│   │   ├── projects.js
│   │   ├── services.js
│   │   └── technologies.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   ├── Projects.jsx
│   │   ├── Services.jsx
│   │   └── Technologies.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## 🎨 Customization

### Changing Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      }
    }
  }
}
```

### Updating Content

Edit the data files in `src/data/`:
- `services.js` - Service information
- `technologies.js` - Technology stack
- `projects.js` - Portfolio projects

### Modifying Components

All components are located in `src/components/` and can be customized as needed.

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 📧 Contact

For questions or support, please contact hello@technova.com

---

Built with ❤️ using React and Vite
