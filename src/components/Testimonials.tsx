import React from 'react';
import { Star, Instagram, Quote, Heart } from 'lucide-react';
import { REVIEWS_DATA, INSTAGRAM_POSTS } from '../data/outfits';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-2">
          <span className="text-amber-800 text-xs font-bold uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full border border-amber-200">
            Real Clients & Real Brides
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-stone-900">
            Loved by Fashion Lovers Across Pakistan
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 max-w-xl mx-auto">
            Read authentic reviews from clients who rented & purchased their dream wedding & party outfits with Wear & Share.
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS_DATA.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400 gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-amber-200" />
                </div>

                <p className="text-xs text-stone-700 italic leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-bold text-stone-900">{rev.author}</h4>
                  <span className="text-stone-400 text-[11px]">{rev.city} • {rev.date}</span>
                </div>
                <span className="text-[10px] text-amber-900 bg-amber-50 px-2 py-1 rounded font-medium border border-amber-200">
                  Verified Client
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram Grid Header */}
        <div className="pt-10 border-t border-stone-200 text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-rose-900 font-bold text-sm">
            <Instagram className="w-5 h-5 text-rose-700" />
            <span>Follow Us on Instagram @wear_share.pk</span>
          </div>
          <p className="text-xs text-stone-500">
            Tag @wear_share.pk in your photos to get featured on our feed! 💫
          </p>
        </div>

        {/* Instagram Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href="https://www.instagram.com/wear_share.pk"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-xl overflow-hidden bg-stone-200 block shadow-xs"
            >
              <img
                src={post.image}
                alt="Wear & Share Instagram"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 text-white">
                <div className="flex items-center gap-1 text-xs font-semibold">
                  <Heart className="w-4 h-4 text-rose-400 fill-current" />
                  <span>{post.likes}</span>
                </div>
                <p className="text-[10px] line-clamp-2 mt-1 text-amber-100/90">
                  {post.caption}
                </p>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
