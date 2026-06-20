import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-black text-white">

      <nav className="bg-gray-900 border-b border-gray-700 p-4">
        <div className="flex gap-8">

          <Link
            href="/admin/dashboard"
            className="hover:text-blue-400"
          >
            Dashboard
          </Link>

          <Link
            href="/admin"
            className="hover:text-blue-400"
          >
            Add Knowledge
          </Link>

          <Link
            href="/admin/knowledge"
            className="hover:text-blue-400"
          >
            Knowledge Manager
          </Link>

          <Link
            href="/"
            className="hover:text-blue-400"
          >
            Chat
          </Link>

        </div>
      </nav>

      {children}

    </div>
  );
}