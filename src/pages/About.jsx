export default function About() {
  return (
    <div className="mx-auto max-w-3xl py-12">
      <h1 className="text-4xl md:text-5xl font-heading font-bold mb-8">About NexusBlog</h1>
      <div className="prose prose-lg dark:prose-invert font-sans max-w-none">
        <p>
          Welcome to NexusBlog, a modern demonstration of the power of React, TailwindCSS, and visionary UI design. 
          Created to inspire and educate, this space is dedicated to exploring the intersection of design, technology, and human productivity.
        </p>
        <p>
          I am Elena Rostova, a fictional web architect passionate about pushing the boundaries of what is possible on the web. 
          When I'm not writing code or designing user interfaces, I enjoy sharing my knowledge with the developer community.
        </p>
        <h2>Our Mission</h2>
        <ul>
          <li>To provide high-quality, actionable insights into frontend development.</li>
          <li>To explore the aesthetics of the modern web.</li>
          <li>To build tools that look as good as they function.</li>
        </ul>
        <h2>Get in Touch</h2>
        <p>If you'd like to collaborate or just say hello, feel free to drop me a message via the Contact page.</p>
      </div>
    </div>
  );
}
