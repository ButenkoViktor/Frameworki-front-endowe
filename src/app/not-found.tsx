import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>404 — nie ma takiej strony</h1>
      <p>Sprawdź adres albo wróć na stronę główną.</p>
      <Link href="/">Strona główna</Link>
    </>
  );
}