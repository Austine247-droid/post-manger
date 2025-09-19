# Post Manager (CRUD App) Assessment

A simple **CRUD (Create, Read, Update, Delete) application** built with **React, TypeScript, and TailwindCSS**, using the [JSONPlaceholder API](https://jsonplaceholder.typicode.com) as a mock backend.

This app demonstrates:

- Fetching posts from an API
- Creating new posts
- Updating existing posts
- Deleting posts
- Managing UI state with **React Hooks** (`useState`, `useEffect`)

---

## 🚀 Features

- 📄 **View Posts** – Fetches and displays posts from the API
- ➕ **Add Post** – Create new posts with a form
- ✏️ **Edit Post** – Update post content (with PUT request)
- ❌ **Delete Post** – Remove posts (with DELETE request)
- 🎨 **Responsive UI** – Styled with TailwindCSS

---

## 🛠️ Tech Stack

- **Frontend:** React + TypeScript
- **Styling:** TailwindCSS
- **API:** JSONPlaceholder (mock API)
- **Build Tool:** Vite

---

## 📂 Project Structure

```
src/
│── components/
│ ├── layouts/
│ │ ├── Layout.tsx
│ │ └── PageNav.tsx
│ ├── common/
│ │ └── PostCard.tsx
│ ├── HomePage.tsx
│ ├── PostForm.tsx
│── interfaces/
│ └── index.ts
│── App.tsx
│── main.tsx
```

## ⚡ Setup Instructions

1 Clone the Repository

```
git clone https://github.com/your-username/post-manager.git
cd post-manager
```

2 Install Dependencies

```
npm install
```

3 Run the Development Server

```
npm run dev
```

4 App will be available at:
👉 http://localhost:

## 🧪 API Endpoints Used

- Fetch Posts (GET):

```
https://jsonplaceholder.typicode.com/posts?_limit=10
```

- Create Post (POST):

```
https://jsonplaceholder.typicode.com/posts

```

- Update Post (PUT):

```
https://jsonplaceholder.typicode.com/posts/:id
```

- Delete Post (DELETE):

```
https://jsonplaceholder.typicode.com/posts/:id

```

## ✅ Usage

- View posts on homepage.

- Click "Add Post" to create a new one.

- Click "Edit" to update a post (pre-fills form).

- Click "Delete" to remove a post.
