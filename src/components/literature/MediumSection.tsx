import React from 'react';
import { motion } from 'motion/react';
import mediumData from '@/data/medium.json';

export default function MediumSection() {
  const { posts, profileUrl } = mediumData;

  if (!posts || posts.length === 0) return null;

  return (
    <section className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl w-full"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-sm uppercase tracking-widest text-emerald-400 font-semibold">
            Medium Blogs
          </h2>
          {profileUrl && (
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gray-400 hover:text-emerald-300 border border-gray-700 hover:border-emerald-500/40 rounded-full px-3 py-1 bg-gray-900/50 transition-all"
            >
              View all on Medium →
            </a>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post, i) => (
            <motion.a
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-black/40 backdrop-blur-md border border-white/10 hover:border-emerald-400/40 rounded-2xl shadow-2xl relative overflow-hidden group flex flex-col transition-colors"
            >
              {/* Subtle gradient background effect */}
              <div className="absolute top-0 right-0 -mt-16 -mr-16 w-48 h-48 bg-emerald-500 rounded-full blur-[90px] opacity-10 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none"></div>

              {post.coverImage && (
                <div className="relative h-44 w-full overflow-hidden border-b border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
              )}

              <div className="relative z-10 p-6 md:p-8 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-gray-500">{post.readTime}</span>
                  <span className="text-xs text-gray-500 border border-gray-700 rounded-full px-3 py-1 bg-gray-900/50">
                    {post.publishDate}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-tight group-hover:text-emerald-300 transition-colors">
                  {post.title}
                </h3>

                {post.subtitle && (
                  <p className="text-sm text-gray-400 mb-3">{post.subtitle}</p>
                )}

                <p className="text-gray-300 leading-relaxed italic border-l-2 border-emerald-500/50 pl-4 mb-6">
                  {post.excerpt}
                </p>

                <div className="mt-auto flex items-end justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {post.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-3 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center shrink-0 text-sm text-emerald-300">
                    Read
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
