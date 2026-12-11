// import { Inter } from "next/font/google";
// import { ReactNode } from "react";

// const inter = Inter({
//    subsets:["latin"],
// });

// export default function RootLayout({children}:{children:ReactNode}){
//   return (
//     <html lang="en">
//       <body className={inter.className}>
//         {children}
//       </body>
//     </html>
//   )
// }

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:{
    default: "My Application",
    template: "%s | My Application"
  },
  description: "My dashboard application",
};

export default function RootLayout({
  children,
}:{
  children: React.ReactNode;
}){
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}