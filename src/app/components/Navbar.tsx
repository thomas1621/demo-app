import Link from "next/link";

export function Navbar() {
  return (
    <header className="bg-gray-800 p-4 text-white">
      <nav>
        <Link href="/">Accueil</Link>
      </nav>
    </header>
  );
}
