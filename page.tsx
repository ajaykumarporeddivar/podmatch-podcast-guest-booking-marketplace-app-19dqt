import { useRouter } from 'next/router';
import { cn } from '@/lib/utils';

export default function YourPage({ params }) {
  const router = useRouter();
  const { feature } = params;

  return (
    <div className="max-w-md p-8 bg-white rounded-lg shadow-sm">
      {/* Add your page components here */}
      <h1 className={cn('font-bold text-lg')}>{feature}</h1>
    </div>
  );
}
>>>