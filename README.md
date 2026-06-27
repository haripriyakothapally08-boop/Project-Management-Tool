# AetherTask | Project Management Dashboard

A modern, high-fidelity, and responsive Project Management Dashboard. This single-page application (SPA) runs entirely in the browser using HTML5, Vanilla CSS, and Vanilla Javascript.

## Key Features

1. **User Authentication**: Secure mockup login and account registration stored inside `localStorage`.
2. **Interactive Dashboard Overview**:
   - Live metrics calculating Total Projects, Completed Tasks, Pending Tasks, and Overdue Deadlines.
   - Dynamic canvas-drawn donut chart showing Task distribution states (To Do, In Progress, Review, Completed).
   - Real-time project progress bars and team workloads tracking.
   - Live activity timeline.
3. **Project & Team Management**:
   - Create new projects with Category tags, Deadlines, and Priorities (Low, Medium, High).
   - Search & Category filters.
   - Register and manage team members, showing active and completed tasks workloads.
4. **Interactive Kanban Board**:
   - Dropdown selection to switch between projects.
   - Core status columns: To Do, In Progress, In Review, and Done.
   - HTML5 Drag-and-drop to update task statuses instantly.
   - Task additions, editing, and deletion.
5. **Aesthetics & Theme**:
   - Custom Glassmorphism UI cards with dynamic dark/light mode toggles.
   - Vibrant layouts with smooth transition effects and hover micro-animations.

---

## Getting Started

Since the project is built using vanilla HTML5, CSS3, and ES6+ JavaScript, there are **no build steps or package installations required**.

### How to Run:
1. **Open directly**: Double-click `index.html` to run in any modern web browser.
2. **Local HTTP Server (Optional but recommended)**:
   If you want a smoother experience, run a static file server in this folder:
   - Python 3: `python -m http.server 8000`
   - Node.js: `npx http-server .` or `npx live-server .`
   Then open `http://localhost:8000` (or the port specified) in your browser.

### Login Credentials (Demo):
- **Email:** `admin@aethertask.com`
- **Password:** `admin123`
- (You can also click **Sign Up** to create a custom user account directly!)
