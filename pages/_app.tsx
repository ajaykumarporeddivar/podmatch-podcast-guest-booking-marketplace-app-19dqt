import { AppProps } from 'next/app';
import { DashboardNavbar } from '@/components/ui/DashboardNavbar';
import { DashboardSidebar } from '@/components/ui/DashboardSidebar';

export function App({ Component, pageProps }: AppProps) {
  return (
    <div>
      <DashboardNavbar />
      <DashboardSidebar />
      <Component {...pageProps} />
    </div>
  );
}