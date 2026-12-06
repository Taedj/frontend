"use client";
import { useState } from "react";
import {
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import clientLogger from "../lib/clientLogger";
import { PortfolioDataProvider } from "../components/PortfolioDataProvider";
import { EcosystemLocaleProvider } from "../components/Projects/EcosystemLocaleProvider";
import "./globals.css";


// export const metadata: Metadata = {
//   title: 'Tidjani Frontend',
//   description: 'Portfolio website',
// }

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 60 * 24 * 3, // 3 days
        gcTime: 1000 * 60 * 60 * 24 * 3, // 3 days
      },
    },
    queryCache: new QueryCache({
      onSuccess: (data, query) => {
        clientLogger.info(`Query success for ${query.queryKey}`, data);
      },
      onError: (err, query) => {
        console.error(`Query error for ${query.queryKey}`, err);
      },
    }),
  }));

  return (
    <QueryClientProvider client={queryClient}>
      <html lang="en">
        <head>
          <script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1648844307965772"
            crossOrigin="anonymous"
          ></script>
        </head>
        <body>
          <EcosystemLocaleProvider>
            <PortfolioDataProvider>{children}</PortfolioDataProvider>
          </EcosystemLocaleProvider>
        </body>
      </html>
    </QueryClientProvider>
  );
}

