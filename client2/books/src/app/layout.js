// app/layout.js
import './page.module.css'; // Adjust the path as necessary

export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
