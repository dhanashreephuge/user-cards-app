# User Cards App

A simple React application that displays user profile cards (name, age, profession) with the ability to edit user information via a modal.

## ✨ Features

- **Reusable Components**: Each user is represented by a `UserCard` component.
- **Edit User Details**: Click the "Edit" button to open a modal and update the user's name, age, and profession.
- **Props & State Demo**: Uses props to pass user data and state for dynamic updates.
- **Responsive Layout**: Cards are displayed in a responsive grid.

## 📂 Project Structure

```
user-cards-app/
├── package.json
├── vite.config.js
├── index.html
├── /src
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   ├── /components
│   │   ├── UserCard.jsx
│   │   └── EditModal.jsx
├── /public
│   └── favicon.svg
```

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/your-username/user-cards-app.git
cd user-cards-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the app
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
```

## 🛠 Tech Stack
- React 18
- Vite (Build tool)
- CSS for styling

## 📖 Learning Goals
- Understand how to pass data via props.
- Manage component state for dynamic updates.
- Use controlled form inputs to edit data.




