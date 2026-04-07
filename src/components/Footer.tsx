export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 mt-auto">
      <div className="max-w-4xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} My Homepage. All rights reserved.</p>
      </div>
    </footer>
  );
}
