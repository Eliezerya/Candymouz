import { motion } from "motion/react";
import { Calendar, User, ArrowRight } from "lucide-react";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Button from "../components/Button";
import Image from "../components/Image";

const Blog = () => {
    const articles = [
        {
            id: 1,
            title: "Understanding Your Menstrual Cycle",
            excerpt: "A comprehensive guide to the four phases of your cycle and how to support your body naturally.",
            author: "Dr. Sarah Chen",
            date: "May 15, 2024",
            category: "Health",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600&h=400",
        },
        {
            id: 2,
            title: "The Power of Ginger: Traditional Wisdom Meets Science",
            excerpt: "Explore how ginger has been used for centuries and what modern research reveals about its benefits.",
            author: "Emma Wilson",
            date: "May 10, 2024",
            category: "Wellness",
            image: "https://images.unsplash.com/photo-1495627866556-9e51a8b129e3?auto=format&fit=crop&q=80&w=600&h=400",
        },
        {
            id: 3,
            title: "Nutrition Tips for Every Phase of Your Cycle",
            excerpt: "Optimize your diet to align with your cycle for better energy and mood throughout the month.",
            author: "Jessica Martinez",
            date: "May 5, 2024",
            category: "Nutrition",
            image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600&h=400",
        },
        {
            id: 4,
            title: "Community Spotlight: Stories of Transformation",
            excerpt: "Read inspiring stories from our community members and how Candymouz has supported their wellness journey.",
            author: "The Candymouz Team",
            date: "April 28, 2024",
            category: "Community",
            image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600&h=400",
        },
    ];

    return (
        <div>
            <Hero
                title="Our Blog"
                subtitle="Insights, tips, and stories about wellness and cycle health"
                layout="centered"
            />

            <div className="px-8 md:px-16 pb-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {articles.map((article, i) => (
                        <Card key={article.id} delay={i * 0.1} className="flex flex-col overflow-hidden cursor-pointer hover:shadow-lg transition-shadow group">
                            <div className="aspect-video overflow-hidden rounded-2xl bg-brand-bg-wave mb-4">
                                <Image
                                    src={article.image}
                                    alt={article.title}
                                    ratio="video"
                                    fit="cover"
                                    rounded="lg"
                                    className="group-hover:scale-110 transition-transform duration-300"
                                />
                            </div>

                            <span className="inline-block text-xs font-semibold text-brand-terracotta bg-brand-cream px-3 py-1 rounded-full w-fit mb-2">
                                {article.category}
                            </span>

                            <h3 className="text-xl font-bold mb-2 leading-tight group-hover:text-brand-terracotta transition-colors">
                                {article.title}
                            </h3>

                            <p className="text-sm opacity-70 mb-4 flex-1">{article.excerpt}</p>

                            <div className="flex items-center justify-between text-xs opacity-60 pt-4 border-t border-black/5">
                                <div className="flex items-center gap-4">
                                    <span className="flex items-center gap-1">
                                        <User size={14} />
                                        {article.author}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Calendar size={14} />
                                        {article.date}
                                    </span>
                                </div>
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Blog;
