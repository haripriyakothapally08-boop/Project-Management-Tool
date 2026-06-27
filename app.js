/**
 * AetherTask - Client-Side App Logic
 * Persisted using LocalStorage. Contains Auth, Routing, Projects, Tasks, Team, Drag-and-Drop, Canvas Charts, and Themes.
 */

// ==========================================================================
// 1. Data Store / State Setup
// ==========================================================================

const DEFAULT_TEAM_MEMBERS = [
    { id: "tm-1", name: "Sarah Connor", email: "sarah@aethertask.com", role: "Product Manager" },
    { id: "tm-2", name: "Rishitha", email: "rishitha23@gmail.com", role: "Frontend Engineer" },
    { id: "tm-3", name: "Bhargavi", email: "bhargavi05@gmail.com", role: "Product Designer" },
    { id: "tm-4", name: "Itisha", email: "itisha04@gmail.com", role: "Backend Engineer" },
    { id: "tm-5", name: "Alveera", email: "alveera08@gmail.com", role: "Fullstack Engineer" }
];

const DEFAULT_PROJECTS = [
    {
        id: "proj-1",
        name: "AetherTask Platform Redesign",
        description: "Modernizing the UX/UI of the project manager portal, implementing glassmorphism, responsive grid, and real-time dashboard analytics.",
        category: "design",
        priority: "high",
        deadline: "2026-07-15",
        createdBy: "Sarah Connor",
        createdAt: "2026-06-01"
    },
    {
        id: "proj-2",
        name: "Core API Scaling & Integration",
        description: "Optimizing database queries, scaling container deployments, and upgrading endpoint security mechanisms for external developers.",
        category: "development",
        priority: "medium",
        deadline: "2026-08-30",
        createdBy: "Sarah Connor",
        createdAt: "2026-06-10"
    },
    {
        id: "proj-3",
        name: "Q3 Product Launch Campaign",
        description: "Planning and scheduling social media outreach, newsletter updates, and product webinars to drive user engagement and adoption.",
        category: "marketing",
        priority: "low",
        deadline: "2026-09-15",
        createdBy: "Sarah Connor",
        createdAt: "2026-06-15"
    }
];

const DEFAULT_TASKS = [
    {
        id: "task-1",
        projectId: "proj-1",
        title: "Create interactive design wireframes",
        description: "Design high-fidelity wireframes in Figma covering the dashboard overview and Kanban screens.",
        assigneeId: "tm-3", // Bhargavi
        priority: "high",
        status: "done",
        deadline: "2026-06-25"
    },
    {
        id: "task-2",
        projectId: "proj-1",
        title: "Implement main CSS grid layout",
        description: "Build the visual shell layout in style.css incorporating responsive flex/grid and theme toggling.",
        assigneeId: "tm-2", // Rishitha
        priority: "high",
        status: "inprogress",
        deadline: "2026-07-01"
    },
    {
        id: "task-3",
        projectId: "proj-1",
        title: "Draft user research findings",
        description: "Consolidate surveys from user testers into a neat executive report.",
        assigneeId: "tm-1", // Sarah
        priority: "medium",
        status: "review",
        deadline: "2026-06-28"
    },
    {
        id: "task-4",
        projectId: "proj-2",
        title: "Optimize slow SQL joins",
        description: "Add indexing and rewrite the user activity tracker queries to run under 50ms.",
        assigneeId: "tm-4", // Itisha
        priority: "high",
        status: "inprogress",
        deadline: "2026-07-10"
    },
    {
        id: "task-5",
        projectId: "proj-2",
        title: "Write integration tests",
        description: "Achieve 85% coverage for all new auth and token validation endpoints.",
        assigneeId: "tm-4", // Itisha
        priority: "medium",
        status: "todo",
        deadline: "2026-07-20"
    },
    {
        id: "task-6",
        projectId: "proj-3",
        title: "Write launching blog post draft",
        description: "Write copy outlining key updates and publish timeline.",
        assigneeId: "tm-1", // Sarah
        priority: "low",
        status: "todo",
        deadline: "2026-06-20"
    }
];

const DEFAULT_ACTIVITIES = [
    { id: "act-1", user: "Sarah Connor", action: "created project", target: "AetherTask Platform Redesign", time: "2026-06-17T18:30:00.000Z" },
    { id: "act-2", user: "Bhargavi", action: "completed task", target: "Create interactive design wireframes", time: "2026-06-17T19:15:00.000Z" },
    { id: "act-3", user: "Rishitha", action: "moved task to in progress", target: "Implement main CSS grid layout", time: "2026-06-17T20:00:00.000Z" }
];

const DEFAULT_USERS = [
    { email: "admin@aethertask.com", password: "admin123", name: "Sarah Connor", role: "Product Manager" }
];

// App Local Storage State Wrapper
class AppState {
    constructor() {
        this.load();
    }

    load() {
        this.users = JSON.parse(localStorage.getItem("at_users")) || DEFAULT_USERS;
        this.projects = JSON.parse(localStorage.getItem("at_projects")) || DEFAULT_PROJECTS;
        this.tasks = JSON.parse(localStorage.getItem("at_tasks")) || DEFAULT_TASKS;
        this.teamMembers = JSON.parse(localStorage.getItem("at_team")) || DEFAULT_TEAM_MEMBERS;
        this.activities = JSON.parse(localStorage.getItem("at_activities")) || DEFAULT_ACTIVITIES;
        this.currentUser = JSON.parse(localStorage.getItem("at_curr_user")) || null;
        this.theme = localStorage.getItem("at_theme") || "dark";

        // Migration to update old default names if they exist in localStorage
        let migrated = false;
        this.teamMembers.forEach(tm => {
            if (tm.name === "Alex Mercer") { tm.name = "Rishitha"; tm.email = "rishitha23@gmail.com"; migrated = true; }
            if (tm.name === "Elena Rostova") { tm.name = "Bhargavi"; tm.email = "bhargavi05@gmail.com"; migrated = true; }
            if (tm.name === "David Chen") { tm.name = "Itisha"; tm.email = "itisha04@gmail.com"; migrated = true; }
            if (tm.name === "Marcus Aurelius") { tm.name = "Alveera"; tm.email = "alveera08@gmail.com"; migrated = true; }
            if (tm.name === "Rishitha" && tm.email === "rishitha@aethertask.com") { tm.email = "rishitha23@gmail.com"; migrated = true; }
            if (tm.name === "Bhargavi" && tm.email === "bhargavi@aethertask.com") { tm.email = "bhargavi05@gmail.com"; migrated = true; }
            if (tm.name === "Itisha" && tm.email === "itisha@aethertask.com") { tm.email = "itisha04@gmail.com"; migrated = true; }
            if (tm.name === "Alveera" && tm.email === "alveera@aethertask.com") { tm.email = "alveera08@gmail.com"; migrated = true; }
        });
        this.activities.forEach(act => {
            if (act.user === "Elena Rostova") { act.user = "Bhargavi"; migrated = true; }
            if (act.user === "Alex Mercer") { act.user = "Rishitha"; migrated = true; }
        });
        if (migrated) {
            this.save();
        }
    }

    save() {
        localStorage.setItem("at_users", JSON.stringify(this.users));
        localStorage.setItem("at_projects", JSON.stringify(this.projects));
        localStorage.setItem("at_tasks", JSON.stringify(this.tasks));
        localStorage.setItem("at_team", JSON.stringify(this.teamMembers));
        localStorage.setItem("at_activities", JSON.stringify(this.activities));
        localStorage.setItem("at_curr_user", JSON.stringify(this.currentUser));
        localStorage.setItem("at_theme", this.theme);
    }

    addActivity(user, action, target) {
        const newAct = {
            id: "act-" + Date.now(),
            user,
            action,
            target,
            time: new Date().toISOString()
        };
        this.activities.unshift(newAct);
        if (this.activities.length > 20) this.activities.pop(); // Keep last 20 logs
        this.save();
    }
}

const state = new AppState();



// ==========================================================================
// 2. Global View Routing & Theme Controllers
// ==========================================================================

const DOM = {
    authScreen: document.getElementById("auth-screen"),
    appLayout: document.getElementById("app-layout"),
    loginBox: document.getElementById("login-box"),
    signupBox: document.getElementById("signup-box"),
    loginForm: document.getElementById("login-form"),
    signupForm: document.getElementById("signup-form"),
    goToSignup: document.getElementById("go-to-signup"),
    goToLogin: document.getElementById("go-to-login"),
    
    themeToggle: document.getElementById("theme-toggle"),
    logoutBtn: document.getElementById("logout-btn"),
    currentUserName: document.getElementById("current-user-name"),
    currentUserRole: document.getElementById("current-user-role"),
    currentUserAvatar: document.getElementById("user-avatar-initials"),
    
    navItems: document.querySelectorAll(".nav-item"),
    appViews: document.querySelectorAll(".app-view"),
    viewTitle: document.getElementById("view-title"),
    viewSubtitle: document.getElementById("view-subtitle"),
    currentDate: document.getElementById("current-date"),
    globalCreateBtn: document.getElementById("global-create-btn"),
    toastContainer: document.getElementById("toast-container"),
    
    // Modals
    modalOverlay: document.getElementById("modal-overlay"),
    modalProject: document.getElementById("modal-create-project"),
    modalTask: document.getElementById("modal-create-task"),
    modalMember: document.getElementById("modal-create-member"),
    
    projectForm: document.getElementById("project-form"),
    taskForm: document.getElementById("task-form"),
    memberForm: document.getElementById("member-form"),
    
    // Forms close/cancel
    closeProjectModal: document.getElementById("close-project-modal"),
    cancelProjectModal: document.getElementById("cancel-project-modal"),
    closeTaskModal: document.getElementById("close-task-modal"),
    cancelTaskModal: document.getElementById("cancel-task-modal"),
    closeMemberModal: document.getElementById("close-member-modal"),
    cancelMemberModal: document.getElementById("cancel-member-modal"),
    
    // Select/Dynamic selectors
    projectSearch: document.getElementById("project-search"),
    projectFilterCategory: document.getElementById("project-filter-category"),
    projectsGrid: document.getElementById("projects-grid"),
    
    taskProjectSelector: document.getElementById("task-project-selector"),
    taskProjectDropdown: document.getElementById("task-project"),
    taskAssigneeDropdown: document.getElementById("task-assignee"),
    taskFormSubmitBtn: document.getElementById("task-submit-btn"),
    taskModalTitle: document.getElementById("task-modal-title"),
    
    // Kanban lists
    columnTodo: document.getElementById("column-todo"),
    columnInprogress: document.getElementById("column-inprogress"),
    columnReview: document.getElementById("column-review"),
    columnDone: document.getElementById("column-done"),
    countTodo: document.getElementById("count-todo"),
    countInprogress: document.getElementById("count-inprogress"),
    countReview: document.getElementById("count-review"),
    countDone: document.getElementById("count-done"),
    
    // Team Roster
    memberSearch: document.getElementById("member-search"),
    teamGrid: document.getElementById("team-grid"),
    
    // Dashboard widgets
    statTotalProjects: document.getElementById("stat-total-projects"),
    statCompletedTasks: document.getElementById("stat-completed-tasks"),
    statCompletionPct: document.getElementById("stat-completion-pct"),
    statPendingTasks: document.getElementById("stat-pending-tasks"),
    statOverdueTasks: document.getElementById("stat-overdue-tasks"),
    statOverdueLbl: document.getElementById("stat-overdue-lbl"),
    dashboardProjectList: document.getElementById("dashboard-project-progress-list"),
    dashboardActivityTimeline: document.getElementById("dashboard-activity-timeline"),
    dashboardTeamWorkload: document.getElementById("dashboard-team-workload-list")
};

// Start Date display
function updateDateDisplay() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    DOM.currentDate.textContent = new Date().toLocaleDateString('en-US', options);
}

// Toast System
function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    let iconName = "info";
    if (type === "success") iconName = "check-circle";
    if (type === "error") iconName = "alert-circle";
    if (type === "warning") iconName = "alert-triangle";
    
    toast.innerHTML = `
        <i data-lucide="${iconName}" class="toast-icon"></i>
        <span class="toast-message">${message}</span>
    `;
    
    DOM.toastContainer.appendChild(toast);
    lucide.createIcons();
    
    // Animation out
    setTimeout(() => {
        toast.classList.add("hide");
        toast.addEventListener("animationend", () => {
            toast.remove();
        });
    }, 3200);
}

// Theme management
function initTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
}
DOM.themeToggle.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    state.save();
});

// View routing
function switchView(viewName) {
    // Nav items
    DOM.navItems.forEach(item => {
        if (item.getAttribute("data-view") === viewName) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });

    // Views
    DOM.appViews.forEach(view => {
        if (view.id === `view-${viewName}`) {
            view.classList.remove("hidden");
        } else {
            view.classList.add("hidden");
        }
    });

    // Subtitle and header tweaks
    switch (viewName) {
        case "dashboard":
            DOM.viewTitle.textContent = "Dashboard";
            DOM.viewSubtitle.textContent = "Real-time workspace statistics and updates.";
            DOM.globalCreateBtn.querySelector("span").textContent = "New Project";
            renderDashboard();
            break;
        case "projects":
            DOM.viewTitle.textContent = "Projects";
            DOM.viewSubtitle.textContent = "Create and track high-level development boards.";
            DOM.globalCreateBtn.querySelector("span").textContent = "Create Project";
            renderProjectsList();
            break;
        case "tasks":
            DOM.viewTitle.textContent = "Tasks Kanban Board";
            DOM.viewSubtitle.textContent = "Organize, assign, and slide tasks across stages.";
            DOM.globalCreateBtn.querySelector("span").textContent = "Add Task";
            initTaskViewDropdowns();
            renderKanbanBoard();
            break;
        case "team":
            DOM.viewTitle.textContent = "Team Members";
            DOM.viewSubtitle.textContent = "Collaborate with cross-functional team roles.";
            DOM.globalCreateBtn.querySelector("span").textContent = "Invite Member";
            renderTeamRoster();
            break;
    }
}

// Attach Nav click handlers
DOM.navItems.forEach(item => {
    item.addEventListener("click", (e) => {
        e.preventDefault();
        const view = item.getAttribute("data-view");
        switchView(view);
    });
});

// Contextual Global CTA Click
DOM.globalCreateBtn.addEventListener("click", () => {
    const activeNav = document.querySelector(".nav-item.active");
    const view = activeNav ? activeNav.getAttribute("data-view") : "dashboard";
    
    if (view === "tasks") {
        openTaskModal();
    } else if (view === "team") {
        openModal(DOM.modalMember);
    } else {
        openModal(DOM.modalProject);
    }
});

// ==========================================================================
// 3. Authentication Handlers
// ==========================================================================

function checkAuthentication() {
    if (state.currentUser) {
        showApp();
    } else {
        showAuth();
    }
}

function showAuth() {
    DOM.authScreen.classList.remove("hidden");
    DOM.appLayout.classList.add("hidden");
}

function showApp() {
    DOM.authScreen.classList.add("hidden");
    DOM.appLayout.classList.remove("hidden");
    
    // Sidebar profile widget details
    DOM.currentUserName.textContent = state.currentUser.name;
    DOM.currentUserRole.textContent = state.currentUser.role || "Administrator";
    
    // Initials avatar
    const nameParts = state.currentUser.name.split(" ");
    const initials = nameParts.map(p => p[0]).join("").toUpperCase().substring(0, 2);
    DOM.currentUserAvatar.textContent = initials;
    
    switchView("dashboard");
    updateDateDisplay();
}

DOM.goToSignup.addEventListener("click", (e) => {
    e.preventDefault();
    DOM.loginBox.classList.add("hidden");
    DOM.signupBox.classList.remove("hidden");
});

DOM.goToLogin.addEventListener("click", (e) => {
    e.preventDefault();
    DOM.signupBox.classList.add("hidden");
    DOM.loginBox.classList.remove("hidden");
});

// Form Submits
DOM.loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const pass = document.getElementById("login-password").value;
    
    const matchedUser = state.users.find(u => u.email === email && u.password === pass);
    
    if (matchedUser) {
        state.currentUser = matchedUser;
        state.save();
        state.addActivity(matchedUser.name, "logged into the system", "");
        showToast(`Welcome back, ${matchedUser.name}!`, "success");
        showApp();
        DOM.loginForm.reset();
    } else {
        showToast("Invalid email or password. Try the demo credentials.", "error");
    }
});

DOM.signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("signup-name").value.trim();
    const email = document.getElementById("signup-email").value.trim().toLowerCase();
    const pass = document.getElementById("signup-password").value;
    
    if (state.users.some(u => u.email === email)) {
        showToast("Email address already registered.", "error");
        return;
    }
    
    const newUser = {
        name,
        email,
        password: pass,
        role: "Team Member"
    };
    
    // Add also to team roster for assignments
    const newTeamMember = {
        id: "tm-" + Date.now(),
        name: name,
        email: email,
        role: "Fullstack Engineer"
    };
    
    state.users.push(newUser);
    state.teamMembers.push(newTeamMember);
    state.currentUser = newUser;
    state.save();
    
    state.addActivity(name, "created a new account", "");
    showToast("Registration successful!", "success");
    showApp();
    
    DOM.signupForm.reset();
    DOM.signupBox.classList.add("hidden");
    DOM.loginBox.classList.remove("hidden");
});

DOM.logoutBtn.addEventListener("click", () => {
    state.addActivity(state.currentUser.name, "logged out of the system", "");
    state.currentUser = null;
    state.save();
    showToast("Successfully logged out.", "info");
    showAuth();
});

// ==========================================================================
// 4. Modals Controller
// ==========================================================================

function openModal(modalEl) {
    DOM.modalOverlay.classList.add("active");
    modalEl.classList.add("active");
}

function closeModal() {
    DOM.modalOverlay.classList.remove("active");
    DOM.modalProject.classList.remove("active");
    DOM.modalTask.classList.remove("active");
    DOM.modalMember.classList.remove("active");
}

// Attach close event listeners
[DOM.modalOverlay, DOM.closeProjectModal, DOM.cancelProjectModal, DOM.closeTaskModal, DOM.cancelTaskModal, DOM.closeMemberModal, DOM.cancelMemberModal].forEach(el => {
    el.addEventListener("click", (e) => {
        if (e.target === DOM.modalOverlay || e.currentTarget === DOM.closeProjectModal || e.currentTarget === DOM.cancelProjectModal || e.currentTarget === DOM.closeTaskModal || e.currentTarget === DOM.cancelTaskModal || e.currentTarget === DOM.closeMemberModal || e.currentTarget === DOM.cancelMemberModal) {
            closeModal();
        }
    });
});

// Modal specific form logic
DOM.projectForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("project-name").value.trim();
    const desc = document.getElementById("project-description").value.trim();
    const cat = document.getElementById("project-category").value;
    const prio = document.getElementById("project-priority").value;
    const dead = document.getElementById("project-deadline").value;
    
    const newProj = {
        id: "proj-" + Date.now(),
        name,
        description: desc,
        category: cat,
        priority: prio,
        deadline: dead,
        createdBy: state.currentUser.name,
        createdAt: new Date().toISOString().split('T')[0]
    };
    
    state.projects.push(newProj);
    state.save();
    
    state.addActivity(state.currentUser.name, "created new project", name);
    showToast("Project created successfully!", "success");
    closeModal();
    DOM.projectForm.reset();
    
    // Switch to projects grid
    switchView("projects");
});

DOM.memberForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("member-name").value.trim();
    const email = document.getElementById("member-email").value.trim().toLowerCase();
    const role = document.getElementById("member-role").value;
    
    if (state.teamMembers.some(tm => tm.email === email)) {
        showToast("Team member email already exists.", "warning");
        return;
    }
    
    const newTM = {
        id: "tm-" + Date.now(),
        name,
        email,
        role
    };
    
    state.teamMembers.push(newTM);
    state.save();
    
    state.addActivity(state.currentUser.name, "invited team member", name);
    showToast(`${name} added to the team roster!`, "success");
    closeModal();
    DOM.memberForm.reset();
    
    renderTeamRoster();
});

// Helper: Open Modal to Create/Edit Task
function openTaskModal(taskId = null) {
    // Populate projects select dropdown
    DOM.taskProjectDropdown.innerHTML = "";
    if (state.projects.length === 0) {
        showToast("Please create a project first before adding tasks.", "warning");
        openModal(DOM.modalProject);
        return;
    }
    
    state.projects.forEach(p => {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = p.name;
        DOM.taskProjectDropdown.appendChild(opt);
    });
    
    // Populate team assignees select dropdown
    DOM.taskAssigneeDropdown.innerHTML = "";
    state.teamMembers.forEach(tm => {
        const opt = document.createElement("option");
        opt.value = tm.id;
        opt.textContent = `${tm.name} (${tm.role})`;
        DOM.taskAssigneeDropdown.appendChild(opt);
    });
    
    if (taskId) {
        // Edit Task mode
        const task = state.tasks.find(t => t.id === taskId);
        if (!task) return;
        
        DOM.taskModalTitle.textContent = "Edit Task Details";
        DOM.taskFormSubmitBtn.textContent = "Save Changes";
        document.getElementById("task-id").value = task.id;
        document.getElementById("task-title").value = task.title;
        document.getElementById("task-description").value = task.description || "";
        DOM.taskProjectDropdown.value = task.projectId;
        DOM.taskAssigneeDropdown.value = task.assigneeId;
        document.getElementById("task-priority").value = task.priority;
        document.getElementById("task-status").value = task.status;
        document.getElementById("task-deadline").value = task.deadline;
    } else {
        // New Task mode
        DOM.taskModalTitle.textContent = "Create New Task";
        DOM.taskFormSubmitBtn.textContent = "Create Task";
        DOM.taskForm.reset();
        document.getElementById("task-id").value = "";
        
        // Default assignee to the logged-in team member
        const currentMember = state.teamMembers.find(tm => tm.email === state.currentUser.email);
        if (currentMember) {
            DOM.taskAssigneeDropdown.value = currentMember.id;
        }
        
        // Match project selection to current task board filter if on tasks board
        const activeNav = document.querySelector(".nav-item.active");
        if (activeNav && activeNav.getAttribute("data-view") === "tasks") {
            DOM.taskProjectDropdown.value = DOM.taskProjectSelector.value;
        }
    }
    
    openModal(DOM.modalTask);
}

DOM.taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const taskId = document.getElementById("task-id").value;
    const title = document.getElementById("task-title").value.trim();
    const desc = document.getElementById("task-description").value.trim();
    const projId = DOM.taskProjectDropdown.value;
    const assId = DOM.taskAssigneeDropdown.value;
    const prio = document.getElementById("task-priority").value;
    const stat = document.getElementById("task-status").value;
    const dead = document.getElementById("task-deadline").value;
    

    
    const matchedProject = state.projects.find(p => p.id === projId);
    const matchedAssignee = state.teamMembers.find(tm => tm.id === assId);
    
    if (taskId) {
        // Edit flow
        const idx = state.tasks.findIndex(t => t.id === taskId);
        if (idx !== -1) {
            const oldStatus = state.tasks[idx].status;
            state.tasks[idx] = {
                id: taskId,
                projectId: projId,
                title,
                description: desc,
                assigneeId: assId,
                priority: prio,
                status: stat,
                deadline: dead
            };
            
            state.save();
            state.addActivity(state.currentUser.name, `updated task details of`, title);
            
            if (oldStatus !== stat) {
                state.addActivity(state.currentUser.name, `moved task to status: ${stat}`, title);
            }
            
            showToast("Task updated successfully!", "success");
        }
    } else {
        // Create flow
        const newTask = {
            id: "task-" + Date.now(),
            projectId: projId,
            title,
            description: desc,
            assigneeId: assId,
            priority: prio,
            status: stat,
            deadline: dead
        };
        
        state.tasks.push(newTask);
        state.save();
        
        state.addActivity(state.currentUser.name, `added task to ${matchedProject.name}`, title);
        
        // Notify team assignment
        if (matchedAssignee) {
            showToast(`Task assigned to ${matchedAssignee.name}`, "info");
        }
        showToast("Task created successfully!", "success");
    }
    
    closeModal();
    DOM.taskForm.reset();
    
    // Auto sync task project dropdown views
    DOM.taskProjectSelector.value = projId;
    
    // Render current active view
    const view = document.querySelector(".nav-item.active").getAttribute("data-view");
    if (view === "tasks") {
        renderKanbanBoard();
    } else if (view === "projects") {
        renderProjectsList();
    } else {
        switchView("tasks");
    }
});

// ==========================================================================
// 5. Dashboard View Logic (Canvas Graphs & Statistics)
// ==========================================================================

let taskChartInstance = null;

function renderDashboard() {
    // 1. Calculations
    const totalProj = state.projects.length;
    const totalTasks = state.tasks.length;
    const completedTasks = state.tasks.filter(t => t.status === "done").length;
    const pendingTasks = state.tasks.filter(t => t.status !== "done").length;
    
    // Overdue Calculations
    const todayStr = new Date().toISOString().split('T')[0];
    const overdueTasks = state.tasks.filter(t => t.status !== "done" && t.deadline < todayStr).length;
    
    // Stats elements text updates
    DOM.statTotalProjects.textContent = totalProj;
    DOM.statCompletedTasks.textContent = completedTasks;
    DOM.statPendingTasks.textContent = pendingTasks;
    DOM.statOverdueTasks.textContent = overdueTasks;
    
    // Percentage rate calculator
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    DOM.statCompletionPct.textContent = `${completionRate}% Rate`;
    
    if (overdueTasks > 0) {
        DOM.statOverdueLbl.textContent = `${overdueTasks} Task(s) Overdue`;
        DOM.statOverdueLbl.parentElement.classList.add("urgent");
    } else {
        DOM.statOverdueLbl.textContent = "All deadlines on schedule";
        DOM.statOverdueLbl.parentElement.classList.remove("urgent");
    }

    // 2. Draw Task Distribution Chart (Canvas API)
    drawDistributionChart();

    // 3. Render Project Health Progress Bars
    renderDashboardProjectHealth();

    // 4. Render Workloads
    renderDashboardWorkload();

    // 5. Render Recent Activities
    renderDashboardActivities();
}

function drawDistributionChart() {
    const canvas = document.getElementById("taskDistributionChart");
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    
    // Clear canvas before redrawing
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const todo = state.tasks.filter(t => t.status === "todo").length;
    const inprogress = state.tasks.filter(t => t.status === "inprogress").length;
    const review = state.tasks.filter(t => t.status === "review").length;
    const done = state.tasks.filter(t => t.status === "done").length;
    
    const total = todo + inprogress + review + done;
    
    // Center count label updates
    document.getElementById("chart-total-count").textContent = total;
    
    const data = [todo, inprogress, review, done];
    // Color mapping based on status variables (matching style.css values)
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const colors = [
        '#a855f7', // todo (purple)
        '#3b82f6', // in progress (blue)
        '#f59e0b', // review (amber)
        '#10b981'  // done (green)
    ];
    
    const labels = ["To Do", "In Progress", "In Review", "Completed"];
    
    // Render Custom Legend HTML
    const legendEl = DOM.toastContainer.parentElement.querySelector("#distribution-legend");
    if (legendEl) {
        legendEl.innerHTML = "";
        labels.forEach((lbl, i) => {
            const pct = total > 0 ? Math.round((data[i] / total) * 100) : 0;
            const item = document.createElement("div");
            item.className = "legend-item";
            item.innerHTML = `
                <span class="legend-label">
                    <span class="legend-color" style="background-color: ${colors[i]}"></span>
                    ${lbl}
                </span>
                <span class="legend-value">${data[i]} (${pct}%)</span>
            `;
            legendEl.appendChild(item);
        });
    }

    if (total === 0) {
        // Draw single empty gray outer circle
        ctx.beginPath();
        ctx.arc(100, 100, 80, 0, 2 * Math.PI);
        ctx.strokeStyle = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";
        ctx.lineWidth = 14;
        ctx.stroke();
        return;
    }
    
    // Draw arcs
    let startAngle = -Math.PI / 2; // Start at top
    
    data.forEach((val, i) => {
        if (val === 0) return;
        const sliceAngle = (val / total) * 2 * Math.PI;
        
        ctx.beginPath();
        ctx.arc(100, 100, 80, startAngle, startAngle + sliceAngle);
        ctx.strokeStyle = colors[i];
        ctx.lineWidth = 14;
        ctx.lineCap = "round"; // Modern rounded look
        ctx.stroke();
        
        startAngle += sliceAngle;
    });
}

function renderDashboardProjectHealth() {
    DOM.dashboardProjectList.innerHTML = "";
    
    if (state.projects.length === 0) {
        DOM.dashboardProjectList.innerHTML = `
            <div class="empty-state small">
                <i data-lucide="folder-open"></i>
                <p>No active projects found.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }
    
    state.projects.slice(0, 4).forEach(p => {
        const projTasks = state.tasks.filter(t => t.projectId === p.id);
        const doneCount = projTasks.filter(t => t.status === "done").length;
        const pct = projTasks.length > 0 ? Math.round((doneCount / projTasks.length) * 100) : 0;
        
        const item = document.createElement("div");
        item.className = "project-progress-item";
        item.innerHTML = `
            <div class="project-progress-info">
                <span class="project-prog-name">${p.name}</span>
                <span class="project-prog-pct">${pct}%</span>
            </div>
            <div class="progress-bar-bg">
                <div class="progress-bar-fill" style="width: ${pct}%"></div>
            </div>
        `;
        
        // Add click integration to open tasks view filtered for this project
        item.style.cursor = "pointer";
        item.addEventListener("click", () => {
            DOM.taskProjectSelector.value = p.id;
            switchView("tasks");
        });
        
        DOM.dashboardProjectList.appendChild(item);
    });
}

function renderDashboardWorkload() {
    DOM.dashboardTeamWorkload.innerHTML = "";
    
    if (state.teamMembers.length === 0) {
        DOM.dashboardTeamWorkload.innerHTML = `
            <div class="empty-state small">
                <i data-lucide="users"></i>
                <p>No team members found.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }
    
    // Sort team members based on their task workload counts
    const sortedTeam = [...state.teamMembers].map(tm => {
        const assignedTasks = state.tasks.filter(t => t.assigneeId === tm.id);
        const openTasksCount = assignedTasks.filter(t => t.status !== "done").length;
        return { ...tm, count: openTasksCount, total: assignedTasks.length };
    }).sort((a, b) => b.count - a.count);
    
    // Max task count for workload baseline (caps visual bar widths)
    const maxTasks = Math.max(...sortedTeam.map(t => t.count), 1);
    
    sortedTeam.slice(0, 4).forEach(tm => {
        const initials = tm.name.split(" ").map(p => p[0]).join("").toUpperCase().substring(0, 2);
        const pct = Math.round((tm.count / maxTasks) * 100);
        
        const item = document.createElement("div");
        item.className = "team-workload-item";
        item.innerHTML = `
            <div class="user-avatar">${initials}</div>
            <div class="team-workload-details">
                <div class="team-workload-meta">
                    <span>${tm.name}</span>
                    <span>${tm.count} active tasks (${tm.total} total)</span>
                </div>
                <div class="progress-bar-bg">
                    <div class="progress-bar-fill" style="width: ${pct}%"></div>
                </div>
            </div>
        `;
        DOM.dashboardTeamWorkload.appendChild(item);
    });
}

function renderDashboardActivities() {
    DOM.dashboardActivityTimeline.innerHTML = "";
    
    if (state.activities.length === 0) {
        DOM.dashboardActivityTimeline.innerHTML = `
            <div class="empty-state small">
                <i data-lucide="activity"></i>
                <p>No activities recorded yet.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }
    
    state.activities.slice(0, 5).forEach(act => {
        // Format relative timestamp
        const timeDiff = Date.now() - new Date(act.time).getTime();
        let relativeTime = "Just now";
        if (timeDiff > 60000) {
            const minutes = Math.floor(timeDiff / 60000);
            relativeTime = `${minutes}m ago`;
            if (minutes > 59) {
                const hours = Math.floor(minutes / 60);
                relativeTime = `${hours}h ago`;
                if (hours > 23) {
                    relativeTime = new Date(act.time).toLocaleDateString();
                }
            }
        }
        
        // Icon matching logic
        let actIcon = "activity";
        let actColor = "bg-primary-light text-primary";
        if (act.action.includes("created")) {
            actIcon = "plus";
            actColor = "bg-success-light text-success";
        } else if (act.action.includes("completed")) {
            actIcon = "check";
            actColor = "bg-success-light text-success";
        } else if (act.action.includes("moved")) {
            actIcon = "arrow-right";
            actColor = "bg-warning-light text-warning";
        } else if (act.action.includes("logged")) {
            actIcon = "shield-alert";
            actColor = "bg-primary-light text-primary";
        }
        
        const item = document.createElement("div");
        item.className = "activity-item";
        item.innerHTML = `
            <div class="activity-icon ${actColor}">
                <i data-lucide="${actIcon}"></i>
            </div>
            <div class="activity-content">
                <span class="activity-title">
                    <strong>${act.user}</strong> ${act.action} <span class="text-primary">${act.target}</span>
                </span>
                <span class="activity-time">${relativeTime}</span>
            </div>
        `;
        DOM.dashboardActivityTimeline.appendChild(item);
    });
    
    lucide.createIcons();
}

// ==========================================================================
// 6. Projects View Logic
// ==========================================================================

function renderProjectsList() {
    DOM.projectsGrid.innerHTML = "";
    
    const query = DOM.projectSearch.value.trim().toLowerCase();
    const catFilter = DOM.projectFilterCategory.value;
    
    let filtered = state.projects;
    
    // 1. Filter Category
    if (catFilter !== "all") {
        filtered = filtered.filter(p => p.category === catFilter);
    }
    
    // 2. Filter Search query
    if (query) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query));
    }
    
    if (filtered.length === 0) {
        DOM.projectsGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1">
                <i data-lucide="folder-search"></i>
                <h3>No projects found</h3>
                <p>Try redefining your filters or create a new project above.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }
    
    filtered.forEach(p => {
        // Calculate milestones progress
        const projTasks = state.tasks.filter(t => t.projectId === p.id);
        const doneCount = projTasks.filter(t => t.status === "done").length;
        const pct = projTasks.length > 0 ? Math.round((doneCount / projTasks.length) * 100) : 0;
        
        // Find assignees mini avatars
        const assigneeIds = [...new Set(projTasks.map(t => t.assigneeId).filter(Boolean))];
        const assignees = state.teamMembers.filter(tm => assigneeIds.includes(tm.id));
        
        // Deadline check
        const todayStr = new Date().toISOString().split('T')[0];
        const isOverdue = p.deadline < todayStr && pct < 100;
        
        const card = document.createElement("div");
        card.className = "project-card";
        card.innerHTML = `
            <div class="project-badge-row">
                <span class="category-badge ${p.category}">${p.category}</span>
                <span class="priority-badge ${p.priority}">
                    <span class="priority-indicator"></span>
                    ${p.priority}
                </span>
            </div>
            <h3>${p.name}</h3>
            <p class="project-desc">${p.description}</p>
            
            <div class="project-tasks-summary">
                <span>Progress</span>
                <span>${doneCount}/${projTasks.length} Tasks (${pct}%)</span>
            </div>
            <div class="progress-bar-bg" style="margin-bottom: 20px;">
                <div class="progress-bar-fill" style="width: ${pct}%"></div>
            </div>
            
            <div class="project-card-footer">
                <div class="project-deadline-info ${isOverdue ? 'overdue' : ''}">
                    <i data-lucide="calendar"></i>
                    <span>${isOverdue ? 'Overdue: ' : 'Due '}${new Date(p.deadline).toLocaleDateString('en-US', {month: 'short', day: 'numeric'})}</span>
                </div>
                <div class="project-members-avatars">
                    ${assignees.slice(0, 3).map(a => {
                        const initials = a.name.split(" ").map(w => w[0]).join("").toUpperCase().substring(0, 2);
                        return `<span class="project-member-mini-avatar" title="${a.name}">${initials}</span>`;
                    }).join("")}
                    ${assignees.length > 3 ? `<span class="project-member-mini-avatar" style="background-color: var(--text-muted)">+${assignees.length - 3}</span>` : ''}
                </div>
            </div>
        `;
        
        // Action: Navigate to Tasks board with selected project on card click
        card.addEventListener("click", (e) => {
            // Prevent navigating if clicking an interactive sub-element
            if (e.target.closest(".project-member-mini-avatar")) return;
            DOM.taskProjectSelector.value = p.id;
            switchView("tasks");
        });
        
        DOM.projectsGrid.appendChild(card);
    });
    
    lucide.createIcons();
}

// Add filters listeners
DOM.projectSearch.addEventListener("input", renderProjectsList);
DOM.projectFilterCategory.addEventListener("change", renderProjectsList);
document.getElementById("add-project-btn").addEventListener("click", () => openModal(DOM.modalProject));

// ==========================================================================
// 7. Kanban Board View & Drag-And-Drop Logic
// ==========================================================================

function initTaskViewDropdowns() {
    DOM.taskProjectSelector.innerHTML = "";
    if (state.projects.length === 0) {
        DOM.taskProjectSelector.innerHTML = `<option value="">-- No Projects Created --</option>`;
        return;
    }
    
    state.projects.forEach((p, idx) => {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = p.name;
        DOM.taskProjectSelector.appendChild(opt);
    });
}

function renderKanbanBoard() {
    const activeProjectId = DOM.taskProjectSelector.value;
    
    // Clear list boxes
    DOM.columnTodo.innerHTML = "";
    DOM.columnInprogress.innerHTML = "";
    DOM.columnReview.innerHTML = "";
    DOM.columnDone.innerHTML = "";
    
    if (!activeProjectId) {
        const emptyMsg = `
            <div class="empty-state" style="grid-column: 1 / -1">
                <i data-lucide="kanban"></i>
                <h3>No active project selected</h3>
                <p>Create a project or select one from the dropdown to manage tasks.</p>
            </div>
        `;
        DOM.columnTodo.parentElement.parentElement.innerHTML = emptyMsg;
        lucide.createIcons();
        return;
    }
    
    // Show Add Task button
    const addTaskBtn = document.getElementById("add-task-btn");
    if (addTaskBtn) {
        addTaskBtn.style.display = "inline-flex";
    }
    
    const projectTasks = state.tasks.filter(t => t.projectId === activeProjectId);
    
    // Update count labels
    DOM.countTodo.textContent = projectTasks.filter(t => t.status === "todo").length;
    DOM.countInprogress.textContent = projectTasks.filter(t => t.status === "inprogress").length;
    DOM.countReview.textContent = projectTasks.filter(t => t.status === "review").length;
    DOM.countDone.textContent = projectTasks.filter(t => t.status === "done").length;
    
    projectTasks.forEach(task => {
        const assignee = state.teamMembers.find(tm => tm.id === task.assigneeId);
        const assigneeInitials = assignee ? assignee.name.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2) : "??";
        
        // Deadline checking
        const todayStr = new Date().toISOString().split('T')[0];
        const isOverdue = task.deadline < todayStr && task.status !== "done";
        
        const card = document.createElement("div");
        card.className = "task-card";
        card.setAttribute("draggable", "true");
        card.setAttribute("data-task-id", task.id);
        
        card.innerHTML = `
            <div class="task-card-header">
                <span class="task-priority-tag ${task.priority}">
                    <span class="task-priority-dot"></span>
                    ${task.priority}
                </span>
                <div class="task-card-actions">
                    <button class="btn-edit-task" title="Edit Task" style="background:none; border:none; color:var(--text-muted); cursor:pointer; padding:2px;"><i data-lucide="edit-3" style="width:14px; height:14px;"></i></button>
                    <button class="btn-delete-task" title="Delete Task" style="background:none; border:none; color:var(--text-muted); cursor:pointer; padding:2px;"><i data-lucide="trash-2" style="width:14px; height:14px;"></i></button>
                </div>
            </div>
            <h5>${task.title}</h5>
            <p class="task-desc-short">${task.description || 'No description provided.'}</p>
            <div class="task-card-footer">
                <span class="task-due-date ${isOverdue ? 'overdue' : ''}">
                    <i data-lucide="clock"></i>
                    ${isOverdue ? 'Overdue: ' : ''}${new Date(task.deadline).toLocaleDateString('en-US', {month: 'short', day: 'numeric'})}
                </span>
                <span class="task-assignee-avatar" title="${assignee ? assignee.name + ' - ' + assignee.role : 'Unassigned'}">${assigneeInitials}</span>
            </div>
        `;
        
        // Edit button click handler
        card.querySelector(".btn-edit-task").addEventListener("click", (e) => {
            e.stopPropagation();
            openTaskModal(task.id);
        });
        
        // Delete button click handler
        card.querySelector(".btn-delete-task").addEventListener("click", (e) => {
            e.stopPropagation();
            if (confirm(`Are you sure you want to delete the task: "${task.title}"?`)) {
                state.tasks = state.tasks.filter(t => t.id !== task.id);
                state.save();
                state.addActivity(state.currentUser.name, "deleted task", task.title);
                showToast("Task deleted.", "info");
                renderKanbanBoard();
            }
        });
        
        // Drag events on cards
        card.addEventListener("dragstart", (e) => {
            card.classList.add("dragging");
            e.dataTransfer.setData("text/plain", task.id);
        });
        card.addEventListener("dragend", () => {
            card.classList.remove("dragging");
        });
        
        // Double click card to edit
        card.addEventListener("dblclick", () => {
            openTaskModal(task.id);
        });
        
        // Distribute to corresponding column wrapper
        if (task.status === "todo") DOM.columnTodo.appendChild(card);
        else if (task.status === "inprogress") DOM.columnInprogress.appendChild(card);
        else if (task.status === "review") DOM.columnReview.appendChild(card);
        else if (task.status === "done") DOM.columnDone.appendChild(card);
    });
    
    lucide.createIcons();
    attachDragAndDropHandlers();
}

DOM.taskProjectSelector.addEventListener("change", renderKanbanBoard);
document.getElementById("add-task-btn").addEventListener("click", () => openTaskModal());

// Drag & Drop Column Wrapper Handlers
function attachDragAndDropHandlers() {
    const columns = document.querySelectorAll(".kanban-cards-wrapper");
    
    columns.forEach(col => {
        col.addEventListener("dragover", (e) => {
            e.preventDefault();
            col.classList.add("dragover");
        });
        
        col.addEventListener("dragleave", () => {
            col.classList.remove("dragover");
        });
        
        col.addEventListener("drop", (e) => {
            e.preventDefault();
            col.classList.remove("dragover");
            
            const taskId = e.dataTransfer.getData("text/plain");
            const destinationStatus = col.parentElement.getAttribute("data-status");
            
            const task = state.tasks.find(t => t.id === taskId);
            
            if (task && task.status !== destinationStatus) {
                const oldStatus = task.status;
                task.status = destinationStatus;
                state.save();
                
                state.addActivity(state.currentUser.name, `moved task from ${oldStatus} to ${destinationStatus}`, task.title);
                showToast(`Moved task to ${col.previousElementSibling.querySelector("h4").textContent}`, "success");
                
                // Re-render board
                renderKanbanBoard();
            }
        });
    });
}

// ==========================================================================
// 8. Team Roster View Logic
// ==========================================================================

function renderTeamRoster() {
    DOM.teamGrid.innerHTML = "";
    
    const query = DOM.memberSearch.value.trim().toLowerCase();
    let filtered = state.teamMembers;
    
    if (query) {
        filtered = filtered.filter(tm => tm.name.toLowerCase().includes(query) || tm.role.toLowerCase().includes(query));
    }
    
    if (filtered.length === 0) {
        DOM.teamGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1">
                <i data-lucide="user-minus"></i>
                <h3>No team members found</h3>
                <p>Try searching another name or invite a new team member above.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }
    
    filtered.forEach(tm => {
        const initials = tm.name.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2);
        
        // Workloads
        const assignedTasks = state.tasks.filter(t => t.assigneeId === tm.id);
        const completedCount = assignedTasks.filter(t => t.status === "done").length;
        const activeCount = assignedTasks.length - completedCount;
        
        const card = document.createElement("div");
        card.className = "team-card";
        card.innerHTML = `
            <div class="team-avatar-lg">${initials}</div>
            <h3>${tm.name}</h3>
            <span class="team-member-role">${tm.role}</span>
            <span class="team-member-email">${tm.email}</span>
            
            <div class="team-card-stats">
                <div class="team-stat-box">
                    <span class="team-stat-num text-primary">${activeCount}</span>
                    <span class="team-stat-lbl">Active Tasks</span>
                </div>
                <div class="team-stat-box">
                    <span class="team-stat-num text-success">${completedCount}</span>
                    <span class="team-stat-lbl">Completed</span>
                </div>
            </div>
            
            <button class="btn btn-secondary btn-block btn-delete-member" style="margin-top: 20px; font-size: 0.8rem; padding: 6px 12px; border-color: rgba(239, 68, 68, 0.2); color: var(--color-danger);">
                Remove Member
            </button>
        `;
        
        // Remove team member
        card.querySelector(".btn-delete-member").addEventListener("click", (e) => {
            e.stopPropagation();
            if (confirm(`Remove ${tm.name} from the team workspace?`)) {
                state.teamMembers = state.teamMembers.filter(member => member.id !== tm.id);
                // Unassign tasks assigned to them
                state.tasks.forEach(task => {
                    if (task.assigneeId === tm.id) {
                        task.assigneeId = null;
                    }
                });
                state.save();
                state.addActivity(state.currentUser.name, "removed team member", tm.name);
                showToast(`${tm.name} removed.`, "info");
                renderTeamRoster();
            }
        });
        
        DOM.teamGrid.appendChild(card);
    });
    
    lucide.createIcons();
}

DOM.memberSearch.addEventListener("input", renderTeamRoster);
document.getElementById("add-member-btn").addEventListener("click", () => openModal(DOM.modalMember));

// ==========================================================================
// 9. App Initializer Trigger
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    checkAuthentication();
    
    // Add event listener to redraw canvas charts on resize
    window.addEventListener("resize", () => {
        const activeNav = document.querySelector(".nav-item.active");
        if (activeNav && activeNav.getAttribute("data-view") === "dashboard") {
            drawDistributionChart();
        }
    });
});
