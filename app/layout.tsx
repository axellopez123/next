import { ReactNode } from "react";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';

 export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
   return (
     <html lang="en">
       <body>
        <AppRouterCacheProvider>
           {children}
        </AppRouterCacheProvider>
       </body>
     </html>
   );
 }
