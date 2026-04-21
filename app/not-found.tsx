import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center space-y-6">
        <div className="text-6xl font-bold text-gray-900">404</div>
        <h1 className="text-3xl font-bold text-gray-900">Page not found</h1>
        <p className="text-gray-600 max-w-md">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>
        <Link href="/">
          <Button size="lg">Back to Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
