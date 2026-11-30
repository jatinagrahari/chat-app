import type { FC } from "react";

// Page text. Every point here is checked against the current code.
const INTRO =
  "ChatApp is a real-time one-on-one chat app. I built it to learn WebSockets and Socket.IO properly, with a typed backend and a real database.";

const TECH_STACK = [
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express",
      "TypeScript",
      "Socket.IO",
      "PostgreSQL",
      "Prisma",
      "JWT auth with cookies",
      "Zod",
    ],
  },
  {
    title: "Frontend",
    items: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "socket.io-client",
      "Axios",
      "React Router",
      "React Hook Form",
    ],
  },
];

const FEATURES = [
  "Register, login and logout with JWT tokens in httpOnly cookies",
  "Socket connection protected by JWT auth on the handshake",
  "Real-time one-on-one messaging",
  "Messages and chats saved in PostgreSQL",
  "Chat list with the last message, sorted by latest activity",
  "Load the message history of a chat",
  "Search users with debounce",
  "Start a new chat from search (create-or-get chat API, so no duplicate chats)",
  "A new chat shows up in the receiver's sidebar in real time when the first message arrives",
];

const BEST_PRACTICES = [
  "Full TypeScript on both sides, with typed API responses on the frontend",
  "Clean folder structure: routers, controllers, middlewares, sockets, utils, validators",
  "Central error handling with a custom ApiError class and asyncHandler",
  "Input validation with Zod on register and login",
  "Passwords hashed with bcrypt, refresh tokens stored as hashes",
  "Prisma schema split into model files, migrations tracked",
  "Socket logic split into its own files",
  "Small, focused commits with clear messages",
];

const COMING_IN_V2 = [
  "Horizontal scaling with Redis pub/sub (Socket.IO Redis adapter) so many servers can share messages",
  "End-to-end encryption for messages",
  "Group chats",
  "Typing indicator and online/offline status",
  "Unread message count and read receipts",
  "Cursor-based pagination for old messages",
  "Image and file sharing",
  "Rate limiting on APIs and socket events",
];

const LINKS = [
  { label: "GitHub repo", href: "https://github.com/jatinagrahari/chat-app" },
  { label: "Portfolio", href: "https://jatinagrahari.com" },
  { label: "Linkedin", href: "https://linkedin.com/in/jatinagrahari" },
];

const About: FC = () => {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      {/* 1. About the project */}
      <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
        About the project
      </h1>
      <p className="mt-4 text-gray-600">{INTRO}</p>

      {/* 2. Tech stack */}
      <h2 className="mt-12 text-2xl font-bold text-gray-900">Tech stack</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {TECH_STACK.map((group) => (
          <div
            key={group.title}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-gray-900">
              {group.title}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* 3. Features (v1) */}
      <div className="mt-12 flex flex-wrap items-center gap-3">
        <h2 className="text-2xl font-bold text-gray-900">Features</h2>
        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
          v1 · Done
        </span>
      </div>
      <ul className="mt-6 space-y-3 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        {FEATURES.map((feature) => (
          <li key={feature} className="flex gap-3 text-sm text-gray-700">
            <svg
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-green-600"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* 4. How it is built */}
      <h2 className="mt-12 text-2xl font-bold text-gray-900">
        How it is built
      </h2>
      <ul className="mt-6 space-y-3 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        {BEST_PRACTICES.map((point) => (
          <li key={point} className="flex gap-3 text-sm text-gray-700">
            <span
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
            />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      {/* 5. Coming in v2 */}
      <div className="mt-12 flex flex-wrap items-center gap-3">
        <h2 className="text-2xl font-bold text-gray-900">Coming in v2</h2>
        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
          Planned
        </span>
      </div>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {COMING_IN_V2.map((item) => (
          <li
            key={item}
            className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-700"
          >
            {item}
          </li>
        ))}
      </ul>

      {/* Links */}
      <div className="mt-12 flex flex-col gap-3 border-t border-gray-200 pt-8 sm:flex-row">
        {LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-gray-300 px-5 py-2.5 text-center text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
};

export default About;
