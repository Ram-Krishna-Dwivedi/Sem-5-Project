# FocusFlow

A modern productivity and focus timer application built with React, TypeScript, and Tailwind CSS. FocusFlow helps users manage their time effectively using the Pomodoro Technique and provides detailed analytics on productivity patterns.

## 🚀 Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom Notion-inspired design system
- **State Management**: Zustand
- **Icons**: Lucide React
- **Charts**: Recharts
- **Date Handling**: date-fns
- **Utilities**: clsx, tailwind-merge, classnames

## 📁 Project Structure

```
src/
├── components/           # Reusable React components
│   ├── layout/          # Layout components (AppShell, etc.)
│   └── ui/              # UI components (Button, Input, Card, Modal)
├── contexts/            # React contexts for global state
├── hooks/               # Custom React hooks
├── store/               # Zustand stores for state management
├── utils/               # Utility functions and constants
├── views/               # Page-level components
│   ├── Dashboard.tsx    # Main dashboard with stats and overview
│   ├── Timer.tsx        # Focus timer with Pomodoro functionality
│   └── Analytics.tsx    # Productivity analytics and charts
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
└── index.css            # Global styles with Tailwind
```

## 🛠️ Development

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd focusflow-app

# Install dependencies
npm install
```

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Preview production build
npm run preview
```

### Development Workflow

1. **Start the development server**:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

2. **Code organization**:
   - Components should be placed in appropriate directories
   - Use TypeScript interfaces for type safety
   - Follow the established naming conventions
   - Utilize the custom Tailwind utility classes

3. **Styling guidelines**:
   - Use the custom utility classes defined in `index.css`
   - Follow the Notion-inspired design system
   - Maintain consistency with the established color palette and spacing

## 🎨 Design System

### Color Palette

- **Accent Colors**: Blue (#4A90E2), Purple (#9B59B6), Pink (#FF6B9D), Green (#52C41A), Yellow (#FADB14), Orange (#FA8C16)
- **Neutral Tones**: Range from white (#FAFAFA) to dark gray (#141414)
- **Typography**: Inter font family for clean, modern readability

### Component Patterns

- **Cards**: Use `.card` class for consistent card styling
- **Buttons**: Use `.btn-primary`, `.btn-secondary` for standardized buttons
- **Inputs**: Use `.input` class for form inputs
- **Sidebar**: Custom sidebar with collapsible navigation

## 📊 Features

### Dashboard
- Overview of today's focus time and productivity metrics
- Recent activity tracking
- Quick action buttons for common tasks
- Weekly streak and productivity score display

### Timer
- Pomodoro technique implementation
- Customizable work/break durations
- Session type switching (Work, Short Break, Long Break)
- Current task tracking
- Visual timer display with controls

### Analytics
- Weekly focus hours chart
- Productivity trend analysis
- Time distribution by category
- Most focused tasks tracking
- Export functionality for data

## 🔧 Core Dependencies

### Production Dependencies

- **react** & **react-dom**: Core React library
- **lucide-react**: Beautiful, consistent icons
- **recharts**: Flexible chart library for analytics
- **zustand**: Lightweight state management
- **date-fns**: Modern date utility library
- **clsx** & **tailwind-merge**: Utility for conditional CSS classes
- **classnames**: Utility for constructing className strings

### Development Dependencies

- **@vitejs/plugin-react**: Vite plugin for React
- **typescript**: TypeScript compiler
- **tailwindcss**: Utility-first CSS framework
- **eslint**: Code linting and formatting
- **autoprefixer**: CSS post-processing

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:5173`

4. **Explore the application**:
   - Navigate between Dashboard, Timer, and Analytics views
   - Test the responsive design on different screen sizes
   - Explore the interactive components and charts

## 📝 Future Enhancements

- [ ] User authentication and profiles
- [ ] Data persistence with backend integration
- [ ] Advanced analytics and reporting
- [ ] Team collaboration features
- [ ] Mobile app development
- [ ] Integration with calendar and task management tools
- [ ] Custom themes and personalization options

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with modern web technologies and best practices
- Inspired by productivity methodologies like the Pomodoro Technique
- Design influenced by minimal, clean interfaces like Notion
