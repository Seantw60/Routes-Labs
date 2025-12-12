export const metadata = {
  title: 'DonorConnect - CRM API',
  description: 'Educational Next.js 14 project for building a donor management CRM system',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
