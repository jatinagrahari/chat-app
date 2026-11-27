// All text shown on the Home and About pages.
// Edit the text here, the pages only handle layout.

export const HOME_CONTENT = {
  hero: {
    appName: "ChatApp",
    tagline: "Real-time one-on-one chat with your friends.",
    primaryButton: { label: "Get started", to: "/register" },
    secondaryButton: { label: "Log in", to: "/login" },
  },

  howItWorks: {
    title: "How it works",
    subtitle: "Three steps and you are chatting.",
    steps: [
      {
        title: "Create an account",
        description: "Sign up with a username, email and password.",
      },
      {
        title: "Search a user",
        description: "Find a friend by their username or name.",
      },
      {
        title: "Start chatting",
        description: "Send messages and see replies in real time.",
      },
    ],
  },

  features: {
    title: "Features",
    subtitle: "What is under the hood.",
    items: [
      {
        title: "Real-time messages",
        description:
          "Messages are sent over WebSockets using Socket.IO, so they show up right away.",
      },
      {
        title: "Secure login",
        description:
          "Login uses JWT stored in HTTP-only cookies, not in local storage.",
      },
      {
        title: "Chat history",
        description:
          "Every message is saved in the database, so your chats are there when you come back.",
      },
    ],
  },
};

export const ABOUT_CONTENT = {
  intro: {
    title: "About this project",
    paragraphs: [
      "ChatApp is a learning project I built to understand how WebSockets work.",
      "I wanted to see how a normal HTTP server is upgraded to a WebSocket connection, and how the server and the browser keep that connection open to send messages both ways.",
    ],
  },

  techStack: {
    title: "Tech stack",
    groups: [
      {
        title: "Frontend",
        items: [
          "React",
          "TypeScript",
          "React Hook Form",
          "Axios",
          "Socket.IO client",
        ],
      },
      {
        title: "Backend",
        items: [
          "Node.js",
          "Express",
          "TypeScript",
          "Socket.IO",
          "PostgreSQL",
          "Prisma",
          "JWT",
        ],
      },
    ],
  },

  author: {
    title: "Who built it",
    name: "Jatin Agrahari",
    role: "Full-stack developer",
    links: [
      // TODO: add your GitHub profile URL
      { label: "GitHub", href: "#" },
      { label: "LinkedIn", href: "https://linkedin.com/in/jatinagrahari" },
      { label: "Portfolio", href: "https://jatinagrahari.com" },
    ],
  },

  note: {
    title: "Please note",
    text: "This is a learning project, not a production app. Messages are stored in the database and are not end-to-end encrypted. Please do not share passwords or personal information here.",
  },
};
