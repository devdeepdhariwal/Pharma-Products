import './globals.css';

export const metadata = {
  title: 'Pharmaceutical Products Showcase',
  description: 'Professional pharmaceutical products catalog',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
