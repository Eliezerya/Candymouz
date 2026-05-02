import { motion } from "motion/react";
import { Heart, Zap, Leaf, Shield, Sparkles, ShoppingCart } from "lucide-react";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Button from "../components/Button";
import jahe from "../components/img/jahe-kematian.png";

const Shop = () => {
    // ============================================
    // BENEFITS SECTION DATA
    // ============================================
    const benefits = [
        {
            icon: Zap,
            title: "Reduces Menstrual Pain",
            description: "Natural anti-inflammatory formula targets dysmenorrhea effectively",
        },
        {
            icon: Leaf,
            title: "Red Ginger Power",
            description: "Contains gingerol & shogaol to reduce prostaglandin production",
        },
        {
            icon: Heart,
            title: "Iron Support",
            description: "Blackstrap molasses provides natural iron to prevent mild anemia",
        },
        {
            icon: Sparkles,
            title: "Easy to Consume",
            description: "Practical candy form—just take it like a regular sweet treat",
        },
    ];

    // ============================================
    // INGREDIENTS DATA
    // ============================================
    const ingredients = [
        {
            name: "Red Ginger (Zingiber officinale)",
            role: "Active Anti-Inflammatory",
            description:
                "A powerful natural remedy containing gingerol and shogaol compounds. These work by reducing prostaglandin production, the hormone responsible for menstrual cramps and pain. Traditionally used for centuries in Asian wellness practices.",
        },
        {
            name: "Blackstrap Molasses",
            role: "Natural Sweetener + Iron Source",
            description:
                "Rich in bioavailable iron, calcium, and minerals. Supports your body during menstruation when iron levels naturally drop. Provides natural sweetness while delivering functional nutrition.",
        },
    ];

    // ============================================
    // WHY IT'S DIFFERENT DATA
    // ============================================
    const comparisons = [
        {
            aspect: "Format",
            traditional: "Pills, tablets, or liquids",
            candymouz: "Natural herbal candy",
        },
        {
            aspect: "Ingredients",
            traditional: "Synthetic compounds",
            candymouz: "100% natural ingredients",
        },
        {
            aspect: "Appeal",
            traditional: "Medical feeling",
            candymouz: "Enjoyable & practical",
        },
        {
            aspect: "Iron Support",
            traditional: "Not included",
            candymouz: "Built-in with molasses",
        },
    ];

    return (
        <div className="w-full">
            {/* ============================================ */}
            {/* HERO SECTION */}
            {/* ============================================ */}
            <Hero
                title="Candymouz"
                subtitle="Natural menstrual pain relief designed for teenage girls and young women"
                layout="centered"
                actions={
                    <div className="flex gap-4 flex-wrap justify-center">
                        <Button variant="primary" size="md" className="flex items-center gap-2">
                            <ShoppingCart size={20} />
                            Buy Now
                        </Button>
                        <Button variant="outline" size="md">
                            Learn More
                        </Button>
                    </div>
                }
            />

            {/* ============================================ */}
            {/* ABOUT SECTION */}
            {/* ============================================ */}
            <section className="px-8 md:px-16 py-24 bg-gradient-to-b from-transparent to-brand-cream/20">
                <div className="max-w-4xl mx-auto">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
                        <h2 className="text-4xl md:text-5xl font-bold text-brand-brown mb-8 text-center">
                            The Problem
                        </h2>
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <img
                                    src={jahe}
                                    alt="Red Ginger"
                                    className="w-full rounded-3xl shadow-lg"
                                />
                            </div>
                            <div>
                                <p className="text-lg opacity-80 mb-6 leading-relaxed">
                                    Dysmenorrhea affects millions of teenage girls worldwide. Monthly menstrual pain often leads to:
                                </p>
                                <ul className="space-y-3 mb-8">
                                    <li className="flex gap-3 items-start">
                                        <span className="text-brand-terracotta font-bold text-xl">•</span>
                                        <span className="opacity-75">Missing school or important activities</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <span className="text-brand-terracotta font-bold text-xl">•</span>
                                        <span className="opacity-75">Reliance on synthetic pain medication</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <span className="text-brand-terracotta font-bold text-xl">•</span>
                                        <span className="opacity-75">Iron deficiency from regular menstruation</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <span className="text-brand-terracotta font-bold text-xl">•</span>
                                        <span className="opacity-75">Limited natural alternatives</span>
                                    </li>
                                </ul>
                                <p className="text-lg opacity-80 leading-relaxed">
                                    <span className="font-semibold text-brand-terracotta">Candymouz was designed to change that.</span> A practical, natural solution that fits seamlessly into your life.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ============================================ */}
            {/* BENEFITS SECTION */}
            {/* ============================================ */}
            <section className="px-8 md:px-16 py-24">
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="max-w-6xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-brand-brown mb-4 text-center">
                        Why Candymouz Works
                    </h2>
                    <p className="text-lg opacity-70 text-center mb-16 max-w-2xl mx-auto">
                        A carefully formulated blend of natural ingredients backed by traditional wisdom and modern science
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {benefits.map((benefit, i) => {
                            const Icon = benefit.icon;
                            return (
                                <Card key={i} delay={i * 0.1}>
                                    <motion.div
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        whileInView={{ scale: 1, opacity: 1 }}
                                        transition={{ duration: 0.5, delay: i * 0.1 }}
                                        viewport={{ once: true }}
                                        className="flex flex-col items-center text-center"
                                    >
                                        <div className="w-16 h-16 bg-brand-terracotta/10 rounded-full flex items-center justify-center mb-4">
                                            <Icon size={32} className="text-brand-terracotta" />
                                        </div>
                                        <h3 className="text-xl font-bold text-brand-brown mb-3">{benefit.title}</h3>
                                        <p className="text-sm opacity-70 leading-relaxed">{benefit.description}</p>
                                    </motion.div>
                                </Card>
                            );
                        })}
                    </div>
                </motion.div>
            </section>

            {/* ============================================ */}
            {/* INGREDIENTS SECTION */}
            {/* ============================================ */}
            <section className="px-8 md:px-16 py-24 bg-brand-cream/30">
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="max-w-5xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-brand-brown mb-4 text-center">
                        The Science Behind It
                    </h2>
                    <p className="text-lg opacity-70 text-center mb-16 max-w-2xl mx-auto">
                        Every ingredient has a purpose in relieving pain and supporting your health
                    </p>

                    <div className="space-y-8">
                        {ingredients.map((ingredient, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <Card className="border-l-4 border-l-brand-terracotta">
                                    <div className="flex items-start gap-6">
                                        <div className="flex-shrink-0">
                                            <Leaf className="text-brand-terracotta" size={40} />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-2xl font-bold text-brand-brown mb-2">
                                                {ingredient.name}
                                            </h3>
                                            <p className="text-sm font-semibold text-brand-terracotta mb-3">
                                                {ingredient.role}
                                            </p>
                                            <p className="text-base opacity-75 leading-relaxed">
                                                {ingredient.description}
                                            </p>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* ============================================ */}
            {/* WHY IT'S DIFFERENT SECTION */}
            {/* ============================================ */}
            <section className="px-8 md:px-16 py-24">
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="max-w-5xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-brand-brown mb-4 text-center">
                        Candymouz vs. Traditional Solutions
                    </h2>
                    <p className="text-lg opacity-70 text-center mb-16 max-w-2xl mx-auto">
                        Why Candymouz stands out in the market
                    </p>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b-2 border-brand-terracotta">
                                    <th className="text-left py-4 px-4 font-bold text-brand-brown">Aspect</th>
                                    <th className="text-left py-4 px-4 font-bold text-brand-brown">Traditional Solutions</th>
                                    <th className="text-left py-4 px-4 font-bold text-brand-terracotta">Candymouz</th>
                                </tr>
                            </thead>
                            <tbody>
                                {comparisons.map((comp, i) => (
                                    <motion.tr
                                        key={i}
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ duration: 0.4, delay: i * 0.05 }}
                                        viewport={{ once: true }}
                                        className="border-b border-gray-200 hover:bg-brand-cream/50 transition-colors"
                                    >
                                        <td className="py-4 px-4 font-semibold text-brand-brown">{comp.aspect}</td>
                                        <td className="py-4 px-4 opacity-70">{comp.traditional}</td>
                                        <td className="py-4 px-4 font-semibold text-brand-terracotta">{comp.candymouz}</td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </section>

            {/* ============================================ */}
            {/* CTA SECTION */}
            {/* ============================================ */}
            <section className="px-8 md:px-16 py-24 bg-gradient-to-r from-brand-terracotta/10 via-brand-cream/20 to-brand-terracotta/10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-brand-brown mb-6">
                        Ready to Take Control?
                    </h2>
                    <p className="text-lg opacity-75 mb-10 leading-relaxed">
                        Join thousands of teenagers and young women who've found relief with Candymouz. Natural, practical, and designed specifically for you.
                    </p>
                    <div className="flex gap-4 flex-wrap justify-center">
                        <Button variant="primary" size="lg" className="flex items-center gap-2">
                            <ShoppingCart size={20} />
                            Order Now
                        </Button>
                        <Button variant="secondary" size="lg">
                            Share Your Story
                        </Button>
                    </div>
                </motion.div>
            </section>
        </div>
    );
};

export default Shop;
