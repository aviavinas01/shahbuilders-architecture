export default function Footer() {
  return (
    <footer className="border-t border-black/10">
      <div className="mx-auto max-w-7xl px-6 py-8 text-sm text-stone">
        © {new Date().getFullYear()} Studio
      </div>
    </footer>
  );
}
