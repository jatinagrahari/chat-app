import type { FC } from "react";
import { ABOUT_CONTENT } from "../constant/Data";

const { intro, techStack, author, note } = ABOUT_CONTENT;

const About: FC = () => {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      {/* What this project is */}
      <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
        {intro.title}
      </h1>
      <div className="mt-4 space-y-3 text-gray-600">
        {intro.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {/* Note box */}
      <div
        role="note"
        className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5"
      >
        <p className="text-sm font-semibold text-amber-800">{note.title}</p>
        <p className="mt-1 text-sm text-amber-800">{note.text}</p>
      </div>

      {/* Tech stack */}
      <h2 className="mt-12 text-2xl font-bold text-gray-900">
        {techStack.title}
      </h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {techStack.groups.map((group) => (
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

      {/* Who built it */}
      <h2 className="mt-12 text-2xl font-bold text-gray-900">{author.title}</h2>
      <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
            {author.name.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-gray-900">{author.name}</p>
            <p className="text-sm text-gray-600">{author.role}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {author.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
