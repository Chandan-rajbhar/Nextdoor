import { Newspaper, ChevronRight } from 'lucide-react';

export function NewsCard({ article, onReadMore }) {
  return (
    <article className="bg-white rounded-2xl border border-[#E5E8EB] overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      {article.image && (
        <img
          src={article.image}
          alt={article.headline}
          className="w-full h-24 object-cover bg-[#F3F5F7]"
        />
      )}
      <div className="p-3">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="font-semibold text-[#00B246] bg-[#E8F8EE] px-2.5 py-0.5 rounded-full">
            {article.category}
          </span>
          <span className="text-[#646E78]">{article.publishedAt}</span>
        </div>

        <h3 className="text-sm font-bold text-[#1D232A] mt-2 leading-snug">{article.headline}</h3>
        <p className="text-xs text-[#646E78] mt-1.5 leading-relaxed line-clamp-2">
          {article.description}
        </p>

        <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-[#F0F2F4]">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#646E78]">
            <Newspaper className="w-3.5 h-3.5" />
            {article.publisher}
          </span>
          <button
            type="button"
            onClick={() => onReadMore(article)}
            className="inline-flex items-center gap-0.5 text-xs font-bold text-[#00B246] hover:underline cursor-pointer"
          >
            <span>Read More</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
