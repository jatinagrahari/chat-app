import type { FC } from "react";
import { Link } from "react-router";
import { HOME_CONTENT } from "../constant/Data";

const { hero, howItWorks, features } = HOME_CONTENT;

const Home: FC = () => {
  return (
    <>
      {/* Hero */}
      <section className="bg-gray-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-2">
          {/* Left: text + buttons */}
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
              {hero.appName}
            </h1>
            <p className="mt-4 text-lg text-gray-600">{hero.tagline}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Link
                to={hero.primaryButton.to}
                className="rounded-lg bg-blue-600 px-6 py-3 text-center text-sm font-medium text-white hover:bg-blue-700"
              >
                {hero.primaryButton.label}
              </Link>
              <Link
                to={hero.secondaryButton.to}
                className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-center text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                {hero.secondaryButton.label}
              </Link>
            </div>
          </div>

          {/* Right: static chat preview (decoration only) */}
          <div
            aria-hidden="true"
            className="mx-auto w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-center gap-3 border-b border-gray-200 pb-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-600">
                A
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">alex</p>
                <p className="text-xs text-green-600">online</p>
              </div>
            </div>
            <div className="space-y-3 pt-4">
              <p className="w-fit max-w-[80%] rounded-2xl rounded-bl-sm bg-gray-100 px-3 py-2 text-sm text-gray-800">
                Hey! Are you there?
              </p>
              <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-blue-600 px-3 py-2 text-sm text-white">
                Yes, just got your message.
              </p>
              <p className="w-fit max-w-[80%] rounded-2xl rounded-bl-sm bg-gray-100 px-3 py-2 text-sm text-gray-800">
                That was fast.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            {howItWorks.title}
          </h2>
          <p className="mt-2 text-gray-600">{howItWorks.subtitle}</p>
        </div>

        <ol className="mt-10 grid gap-6 sm:grid-cols-3">
          {howItWorks.steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-gray-200 bg-white p-6"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                {index + 1}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                {step.title}
              </h3>
              <p className="mt-1 text-sm text-gray-600">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Features */}
      <section className="border-t border-gray-200 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              {features.title}
            </h2>
            <p className="mt-2 text-gray-600">{features.subtitle}</p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.items.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <div className="h-1 w-10 rounded-full bg-blue-600" />
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
