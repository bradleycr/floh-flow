'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { InstagramPost } from '@/lib/types';

interface MarketGalleryProps {
  marketHandle?: string;
  marketId: string;
}

export default function MarketGallery({ marketHandle, marketId }: MarketGalleryProps) {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!marketHandle) {
      setIsLoading(false);
      return;
    }

    const fetchPosts = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(`/api/instagram/${encodeURIComponent(marketHandle)}`);
        const result = await response.json();

        if (result.success) {
          setPosts(result.data || []);
        } else {
          setError(result.error || 'Failed to load posts');
        }
      } catch (err) {
        console.error('[v0] Error fetching Instagram posts:', err);
        setError('Failed to load Instagram posts');
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, [marketHandle]);

  if (!marketHandle) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-lg p-5">
        <h2 className="font-semibold text-foreground mb-4">Live Feed</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="aspect-square bg-secondary rounded-lg animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-card border border-border rounded-lg p-5">
        <h2 className="font-semibold text-foreground mb-3">Live Feed</h2>
        <p className="text-sm text-muted-foreground">{error}</p>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-5">
        <h2 className="font-semibold text-foreground mb-3">Live Feed</h2>
        <p className="text-sm text-muted-foreground">
          No recent posts. Follow @{marketHandle} on Instagram for updates.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-foreground">Live Feed</h2>
        <a
          href={`https://instagram.com/${marketHandle}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-primary hover:underline"
        >
          View on Instagram →
        </a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {posts.map((post) => (
          <a
            key={post.id}
            href={`https://instagram.com/p/${post.instagram_post_id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square rounded-lg overflow-hidden border border-border hover:border-primary transition-colors"
          >
            <img
              src={post.image_url}
              alt={post.caption}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />

            {/* Hover overlay with likes */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <div className="text-center text-white">
                <p className="text-lg font-semibold">{post.likes}</p>
                <p className="text-xs">likes</p>
              </div>
            </div>
          </a>
        ))}
      </div>

      {posts.length > 0 && (
        <p className="text-xs text-muted-foreground mt-4">
          {posts.length} recent posts • Last updated {new Date().toLocaleTimeString()}
        </p>
      )}
    </div>
  );
}
