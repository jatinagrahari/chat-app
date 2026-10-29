import type { FC } from 'react'

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface AboutProps {}

const About: FC<AboutProps> = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">About</h1>
      <p className="mt-3 text-gray-600">About page placeholder.</p>
    </section>
  )
}

export default About
