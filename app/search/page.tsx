/** @format */

"use client";

import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

// Mock data - replace with your actual API call later
const mockResults = [
  {
    id: 1,
    title: "Complete Guide to Solana Program Development",
    type: "documentation",
    description:
      "Comprehensive guide covering everything about developing programs on Solana including accounts, instructions, and PDAs.",
    url: "https://docs.solana.com/developing/programs",
    author: "Solana Foundation",
    date: "2024-01-15",
  },
  {
    id: 2,
    title: "Building a Solana NFT Marketplace - Full Tutorial",
    type: "video",
    description:
      "Step-by-step video tutorial on building a complete NFT marketplace on Solana with smart contracts and React frontend.",
    url: "https://youtube.com/watch?v=example",
    author: "Solana Dev Channel",
    date: "2024-02-10",
    duration: "45:32",
  },
  {
    id: 3,
    title: "Understanding Solana's Transaction Fees",
    type: "blog",
    description:
      "Deep dive into Solana's fee mechanism, priority fees, compute units, and optimization strategies.",
    url: "https://blog.solana.com/transaction-fees",
    author: "Jane Doe",
    date: "2024-01-28",
  },
  {
    id: 4,
    title: "Just launched our new Solana DeFi aggregator! 🚀",
    type: "tweet",
    description:
      "Announcing our new DeFi aggregator with best rates across all DEXs, zero fees, and lightning fast swaps.",
    url: "https://twitter.com/example/status/123",
    author: "@SolanaBuilder",
    date: "2024-02-14",
  },
  {
    id: 5,
    title: "solana-web3.js - JavaScript API for Solana",
    type: "github",
    description:
      "Official JavaScript library for interacting with Solana blockchain. Fully typed with TypeScript support.",
    url: "https://github.com/solana-labs/solana-web3.js",
    author: "Solana Labs",
    date: "2020-03-15",
  },
];

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get("q") || "";

  // TODO: Replace this with your actual fetch function
  const results = mockResults;

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newQuery = formData.get("q") as string;

    if (newQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(newQuery)}`);
    }
  };

  const getTypeInfo = (type: string) => {
    switch (type) {
      case "documentation":
        return {
          icon: "📚",
          color: "bg-blue-500/20 text-blue-400 border-blue-500/30",
        };
      case "blog":
        return {
          icon: "✍️",
          color: "bg-purple-500/20 text-purple-400 border-purple-500/30",
        };
      case "video":
        return {
          icon: "🎥",
          color: "bg-red-500/20 text-red-400 border-red-500/30",
        };
      case "tweet":
        return {
          icon: "🐦",
          color: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
        };
      case "github":
        return {
          icon: "💻",
          color: "bg-green-500/20 text-green-400 border-green-500/30",
        };
      default:
        return {
          icon: "📄",
          color: "bg-gray-500/20 text-gray-400 border-gray-500/30",
        };
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header with logo and search bar */}
      <header className="border-b border-white/10 bg-black sticky top-0 z-50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="flex items-center gap-2 text-2xl font-black italic hover:opacity-80 transition-opacity shrink-0"
            >
              OPTIC
            </Link>
            <form onSubmit={handleSearch} className="flex-1 max-w-2xl">
              <input
                type="text"
                name="q"
                defaultValue={query}
                placeholder="Search Everything Solana"
                className="w-full px-6 py-2 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:bg-white/15 focus:border-white/40 transition-all"
                autoFocus
              />
            </form>
          </div>
        </div>
      </header>

      {/* Results */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-6">
          <p className="text-white/40 text-sm">
            About {results.length} results for{" "}
            <span className="text-white">"{query}"</span>
          </p>
        </div>

        <div className="space-y-6">
          {results.map((result) => {
            const typeInfo = getTypeInfo(result.type);
            return (
              <Link
                key={result.id}
                href={`/result/${result.id}?q=${encodeURIComponent(query)}`}
                className="block group"
              >
                <div className="p-6 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all">
                  {/* Type badge */}
                  <div className="mb-3">
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${typeInfo.color}`}
                    >
                      <span>{typeInfo.icon}</span>
                      <span className="uppercase">{result.type}</span>
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-xl font-semibold mb-2 group-hover:text-blue-400 transition-colors">
                    {result.title}
                  </h2>

                  {/* Description */}
                  <p className="text-white/60 text-sm mb-3 line-clamp-2">
                    {result.description}
                  </p>

                  {/* Metadata */}
                  <div className="flex items-center gap-3 text-xs text-white/40">
                    <span>{result.author}</span>
                    <span>•</span>
                    <span>{result.date}</span>
                    {result.duration && (
                      <>
                        <span>•</span>
                        <span>{result.duration}</span>
                      </>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* No results */}
        {results.length === 0 && (
          <div className="text-center py-16">
            <p className="text-white/60 text-lg mb-4">
              No results found for "{query}"
            </p>
            <p className="text-white/40 text-sm">
              Try different keywords or check your spelling
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
