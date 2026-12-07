import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Portfolify — Your work deserves a better spotlight',
  description: 'Create a stunning professional portfolio in minutes. No coding, just your story beautifully presented.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
