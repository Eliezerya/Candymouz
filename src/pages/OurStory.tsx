import { motion } from "motion/react";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Button from "../components/Button";
import { Leaf, Heart, Users, Lightbulb } from "lucide-react";

const OurStory = () => {
    const values = [
        {
            icon: <Leaf className="w-8 h-8 text-brand-terracotta" />,
            title: "Natural & Pure",
            description: "We believe in the power of nature. Every product is formulated with clean, effective ingredients.",
        },
        {
            icon: <Heart className="w-8 h-8 text-brand-terracotta" />,
            title: "Wellness First",
            description: "Your health and happiness are at the center of everything we do. We prioritize your wellbeing.",
        },
        {
            icon: <Users className="w-8 h-8 text-brand-terracotta" />,
            title: "Community Driven",
            description: "We're more than a brand — we're a movement. Built by and for people who care about their cycles.",
        },
        {
            icon: <Lightbulb className="w-8 h-8 text-brand-terracotta" />,
            title: "Innovation",
            description: "Combining traditional wisdom with cutting-edge science to create effective solutions.",
        },
    ];

    return (
        <div>
            <Hero
                title="Our Story"
                subtitle="How Candymouz is redefining cycle wellness"
                layout="centered"
            />

            <div className="px-8 md:px-16 py-24">
                {/* Mission Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto mb-24"
                >
                    <h2 className="text-4xl font-bold mb-6 text-brand-brown">Our Mission</h2>
                    <p className="text-lg opacity-80 leading-relaxed mb-4">
                        At Candymouz, we believe that cycle wellness should be simple, natural, and accessible to everyone.
                        We're on a mission to transform how people experience their menstrual cycles by providing effective,
                        science-backed products that support both body and mind.
                    </p>
                    <p className="text-lg opacity-80 leading-relaxed">
                        Founded in 2023, Candymouz combines traditional ginger wisdom with modern nutrition science to
                        create a product that truly makes a difference in people's lives.
                    </p>
                </motion.div>

                {/* Values Grid */}
                <div className="mb-24">
                    <h2 className="text-4xl font-bold mb-12 text-brand-brown text-center">Our Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value, i) => (
                            <Card key={i} delay={i * 0.1} className="text-center flex flex-col items-center gap-4">
                                <div className="p-3 bg-brand-cream rounded-2xl">{value.icon}</div>
                                <h3 className="font-bold text-lg">{value.title}</h3>
                                <p className="text-sm opacity-70">{value.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="bg-brand-bg-wave/50 rounded-3xl p-12 text-center"
                >
                    <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
                    <p className="text-lg opacity-80 mb-8 max-w-2xl mx-auto">
                        Be part of the Candymouz movement. Share your story, learn from others, and discover the power of cycle wellness.
                    </p>
                    <Button size="lg">Get Started Today</Button>
                </motion.div>
            </div>
        </div>
    );
};

export default OurStory;
