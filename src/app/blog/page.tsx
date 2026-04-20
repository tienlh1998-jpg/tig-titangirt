"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Tag, ArrowRight, Search } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/ui/PageTransition";
import { useI18n } from "@/lib/useI18n";

type Post = {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
};

const POSTS: Post[] = [
  {
    id: 1,
    title: "RTX 5090 vs RTX 4090: Có đáng nâng cấp không?",
    excerpt: "Chúng tôi đã test cả hai card trong 20 tựa game AAA. Kết quả khiến nhiều người bất ngờ — hiệu năng tăng 40% nhưng giá cũng tăng gấp đôi.",
    category: "Review",
    date: "14/04/2026",
    readTime: "8 phút",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800",
    featured: true,
  },
  {
    id: 2,
    title: "Build PC 30 triệu 2026: Cấu hình tối ưu nhất hiện tại",
    excerpt: "Với ngân sách 30 triệu, bạn có thể sở hữu một cỗ máy chơi game 1440p mượt mà. Đây là cấu hình TIG khuyến nghị.",
    category: "Hướng dẫn",
    date: "10/04/2026",
    readTime: "12 phút",
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "AMD Ryzen 7 9800X3D: Vua gaming CPU 2026",
    excerpt: "3D V-Cache thế hệ mới đẩy hiệu năng gaming lên tầm cao mới. Chúng tôi đã test với 15 tựa game phổ biến nhất.",
    category: "Review",
    date: "07/04/2026",
    readTime: "10 phút",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    title: "Hướng dẫn đi dây PC đẹp từ A đến Z",
    excerpt: "Cable management không chỉ để đẹp — nó còn giúp tản nhiệt tốt hơn và dễ bảo trì. Xem hướng dẫn chi tiết từ đội kỹ thuật TIG.",
    category: "Hướng dẫn",
    date: "03/04/2026",
    readTime: "15 phút",
    image: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 5,
    title: "Top 5 màn hình gaming 4K tốt nhất dưới 20 triệu",
    excerpt: "Thị trường màn hình 4K 144Hz đang ngày càng phong phú. Chúng tôi đã chọn ra 5 cái tên đáng mua nhất trong tầm giá.",
    category: "So sánh",
    date: "28/03/2026",
    readTime: "7 phút",
    image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 6,
    title: "Tản nhiệt nước AIO vs Air Cooler: Nên chọn gì?",
    excerpt: "Câu hỏi muôn thuở của dân build PC. Chúng tôi phân tích ưu nhược điểm từng loại để bạn đưa ra quyết định đúng đắn.",
    category: "Hướng dẫn",
    date: "22/03/2026",
    readTime: "9 phút",
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80&w=800",
  },
];

const BLOG_CATEGORIES = ["Tất cả", "Review", "Hướng dẫn", "So sánh", "Tin tức"];

const CATEGORY_COLORS: Record<string, string> = {
  Review: "text-neon-blue border-neon-blue/30 bg-neon-blue/10",
  "Hướng dẫn": "text-neon-purple border-neon-purple/30 bg-neon-purple/10",
  "So sánh": "text-neon-red border-neon-red/30 bg-neon-red/10",
  "Tin tức": "text-yellow-400 border-yellow-400/30 bg-yellow-400/10",
};

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [search, setSearch] = useState("");
  const { t } = useI18n();

  const filtered = POSTS.filter((p) => {
    const matchCat = activeCategory === "Tất cả" || p.category === activeCategory;
    const matchSearch = !search.trim() || p.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const featured = POSTS.find((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured || activeCategory !== "Tất cả" || search);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <PageTransition>
        {/* Header */}
        <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              {t("blog.title").split(" ")[0]}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">
                {t("blog.title").split(" ").slice(1).join(" ")}
              </span>
            </h1>
            <p className="text-gray-400 max-w-xl">{t("blog.subtitle")}</p>
          </motion.div>
        </section>

        {/* Filters */}
        <section className="sticky top-16 md:top-20 z-30 bg-background/90 backdrop-blur-md border-b border-white/10 py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-3 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {BLOG_CATEGORIES.map((cat) => (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                    activeCategory === cat ? "bg-neon-blue text-black border-neon-blue" : "border-white/20 text-gray-300 hover:border-neon-blue hover:text-neon-blue"
                  }`}>
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input type="text" placeholder={t("blog.search")} value={search} onChange={(e) => setSearch(e.target.value)}
                aria-label={t("blog.search")}
                className="bg-white/5 border border-white/20 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue w-44" />
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Featured post */}
          {featured && activeCategory === "Tất cả" && !search && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="group relative rounded-2xl overflow-hidden border border-white/10 mb-12 h-72 sm:h-96 cursor-pointer hover:border-white/30 transition-all"
            >
              <div className="absolute inset-0 overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end max-w-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`text-xs font-medium px-2 py-1 rounded border ${CATEGORY_COLORS[featured.category] ?? ""}`}>
                    {featured.category}
                  </span>
                  <span className="text-xs text-gray-400 font-mono">{t("blog.featured")}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 group-hover:text-neon-blue transition-colors">
                  {featured.title}
                </h2>
                <p className="text-gray-300 text-sm mb-4 line-clamp-2">{featured.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Clock size={12} />{featured.readTime}</span>
                  <span>{featured.date}</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Post grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-500">Không tìm thấy bài viết phù hợp.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {(activeCategory === "Tất cả" && !search ? rest : filtered).map((post, i) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group flex flex-col rounded-2xl border border-white/10 bg-black overflow-hidden hover:border-white/30 transition-all hover:-translate-y-1 duration-300"
                >
                  <div className="overflow-hidden h-48 relative">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded border ${CATEGORY_COLORS[post.category] ?? "text-gray-400 border-white/10"}`}>
                        <Tag size={10} className="inline mr-1" />{post.category}
                      </span>
                    </div>
                    <h3 className="text-white font-bold mb-2 group-hover:text-neon-blue transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-1">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500 mt-auto">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1"><Clock size={11} />{post.readTime}</span>
                        <span>{post.date}</span>
                      </div>
                      <button className="flex items-center gap-1 text-neon-blue hover:gap-2 transition-all" aria-label={`${t("blog.read")}: ${post.title}`}>
                        {t("blog.read")} <ArrowRight size={12} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </PageTransition>
      <Footer />
    </main>
  );
}
