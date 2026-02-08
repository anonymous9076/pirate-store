import React from 'react';
import Navbar from '../Components/Navbar';
import Sitedis from '../Components/Sitedis';
import Category from '../Components/Category';
import Carousel from '../Components/Carousel';
import Deals from '../Components/Deals';
import SpecialItems from '../Components/SpecialItems';
import TopRated from '../Components/TopRated';
import Footer from '../Components/Footer';
import { motion } from 'framer-motion';

const SectionWrapper = ({ children, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
        {children}
    </motion.div>
);

function Home() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            <main className="flex-grow">
                {/* Banner Section - Immediate entrance */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                >
                    <Carousel />
                </motion.div>

                {/* Hero Section */}
                <SectionWrapper>
                    <Sitedis />
                </SectionWrapper>

                {/* Quick Categories */}
                <SectionWrapper delay={0.2}>
                    <Category />
                </SectionWrapper>

                {/* Section Divider */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <hr className="border-gray-200" />
                </div>

                {/* Flash Deals Section */}
                <SectionWrapper>
                    <Deals />
                </SectionWrapper>

                {/* Featured / Special Items */}
                <div className="bg-white">
                    <SectionWrapper>
                        <SpecialItems />
                    </SectionWrapper>
                </div>

                {/* Product Recommendations / Top Rated */}
                <div className="pb-16 lg:pb-24">
                    <SectionWrapper>
                        <TopRated />
                    </SectionWrapper>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Home;