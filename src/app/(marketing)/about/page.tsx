import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "O nas",
  description: "Kim jesteśmy i o czym piszemy na Blogowniku.",
  openGraph: {
    title: "O nas",
    description: "Kim jesteśmy i o czym piszemy na Blogowniku.",
  },
};

export default function AboutPage() {
  return (
    <>
      <h1>O nas</h1>
      <p>
        Blogownik to blog o frontendzie — React, Next.js i TypeScript. Piszemy krótko i
        praktycznie, żeby łatwiej ogarnąć nowoczesne narzędzia w projektach.
      </p>
    </>
  );
}