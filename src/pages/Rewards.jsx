import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Ticket, Users, Package, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Rewards = () => {
    const { t, language } = useLanguage();
    const [rewardCategory, setRewardCategory] = useState('all');

    const rewardCategories = ['all', 'tickets', 'meet', 'merch'];

    const redeemableRewards = [
        {
            id: 1,
            titleEn: "Exclusive Director's Cut Access",
            titleTh: "สิทธิ์เข้าชมฉบับตัดต่อผู้กำกับ",
            providerEn: "Independent Film House",
            providerTh: "สตูดิโอภาพยนตร์อิสระ",
            category: "tickets",
            price: 299,
            type: "access",
            image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 2,
            titleEn: "Limited Edition Collector's Poster",
            titleTh: "โปสเตอร์สะสมลิมิเต็ด อิดิชั่น",
            providerEn: "Creative Arts",
            providerTh: "ครีเอทีฟ อาร์ตส์",
            category: "merch",
            price: 350,
            type: "collectible",
            image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1925&auto=format&fit=crop"
        },
        {
            id: 3,
            titleEn: "Digital Art Asset: Hero Prop 3D",
            titleTh: "สินทรัพย์ดิจิทัล: พรอพฮีโร่ 3D",
            providerEn: "Decentralized Media",
            providerTh: "Decentralized Media",
            category: "merch",
            price: 450,
            type: "digital",
            image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop"
        },
        {
            id: 4,
            titleEn: "Movie Premiere Ticket: The Last Light",
            titleTh: "ตั๋วรอบปฐมทัศน์: แสงสุดท้าย",
            providerEn: "Major Cineplex",
            providerTh: "เมเจอร์ ซีนีเพล็กซ์",
            category: "tickets",
            price: 599,
            type: "ticket",
            image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 5,
            titleEn: "Movie Soundtrack Collection",
            titleTh: "คอลเลกชันเพลงประกอบภาพยนตร์",
            providerEn: "Colestia Music",
            providerTh: "Colestia Music",
            category: "merch",
            price: 650,
            type: "digital",
            image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 6,
            titleEn: "VIP Red Carpet Experience",
            titleTh: "ประสบการณ์พรมแดงวีไอพี",
            providerEn: "Colestia Events",
            providerTh: "Colestia Events",
            category: "tickets",
            price: 799,
            type: "experience",
            image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 7,
            titleEn: "Behind the Scenes Access Pass",
            titleTh: "บัตรเข้าชมเบื้องหลังการถ่ายทำ",
            providerEn: "Film Production Partners",
            providerTh: "พันธมิตรการผลิตภาพยนตร์",
            category: "tickets",
            price: 850,
            type: "pass",
            image: "https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 8,
            titleEn: "Signed Movie Script",
            titleTh: "สคริปต์ภาพยนตร์พร้อมลายเซ็น",
            providerEn: "Colestia Archives",
            providerTh: "Colestia Archives",
            category: "merch",
            price: 999,
            type: "collectible",
            image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 9,
            titleEn: "Private Fan Meeting: Cast of Midnight City",
            titleTh: "แฟนมีตติ้งส่วนตัว: นักแสดง Midnight City",
            providerEn: "Colestia Studios",
            providerTh: "Colestia Studios",
            category: "meet",
            price: 1299,
            type: "meeting",
            image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 10,
            titleEn: "Film Production Workshop",
            titleTh: "เวิร์คช็อปการผลิตภาพยนตร์",
            providerEn: "Colestia Academy",
            providerTh: "Colestia Academy",
            category: "tickets",
            price: 1499,
            type: "workshop",
            image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 11,
            titleEn: "Meet the Director: Exclusive Q&A",
            titleTh: "พบผู้กำกับ: Q&A พิเศษ",
            providerEn: "Colestia Studios",
            providerTh: "Colestia Studios",
            category: "meet",
            price: 1799,
            type: "meeting",
            image: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 12,
            titleEn: "Movie Prop Replica Set",
            titleTh: "ชุดจำลองพรอพภาพยนตร์",
            providerEn: "Colestia Collectibles",
            providerTh: "Colestia Collectibles",
            category: "merch",
            price: 1999,
            type: "collectible",
            image: "https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=2070&auto=format&fit=crop"
        }
    ];

    const filteredRewards = redeemableRewards
        .filter(reward => rewardCategory === 'all' || reward.category === rewardCategory)
        .sort((a, b) => a.price - b.price);

    return (
        <div className="pt-24 pb-20 min-h-screen bg-[#050505]">
            <div className="container mx-auto px-4 md:px-6">
                {/* Back Button */}
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
                >
                    <ChevronLeft size={20} />
                    <span>{language === 'th' ? 'กลับหน้าหลัก' : 'Back to Home'}</span>
                </Link>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-10"
                >
                    <span className="inline-block py-1.5 px-4 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-400 text-black text-xs font-bold tracking-widest uppercase mb-4 shadow-[0_0_20px_rgba(234,179,8,0.3)]">
                        {t('reward_spend_flips')}
                    </span>
                    <h1 className="text-3xl md:text-5xl font-display font-bold mb-4 leading-tight">
                        <span className="text-white">{t('reward_redeem_title_1')}</span>{' '}
                        <span className="text-yellow-400">{t('reward_redeem_title_2')}</span>
                        <br />
                        <span className="text-white">{t('reward_redeem_title_3')}</span>
                        <span className="text-purple-500">{t('reward_redeem_title_4')}</span>
                    </h1>
                    <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
                        {t('reward_redeem_desc')}
                    </p>
                </motion.div>

                {/* Category Filter Tabs */}
                <div className="flex justify-center mb-10">
                    <div className="inline-flex p-1.5 rounded-full bg-white/5 border border-white/10 gap-1">
                        {rewardCategories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setRewardCategory(cat)}
                                className={`px-4 md:px-6 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-bold transition-all duration-300 ${rewardCategory === cat
                                    ? 'bg-colestia-purple text-white shadow-lg'
                                    : 'text-gray-400 hover:text-white hover:bg-white/10'
                                    }`}
                            >
                                {t(`reward_category_${cat}`)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Rewards Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredRewards.map((reward, index) => (
                            <motion.div
                                key={reward.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ delay: index * 0.05, duration: 0.4 }}
                                className="group"
                            >
                                <div className="group relative rounded-2xl overflow-hidden aspect-[2/3] border border-white/10 hover:border-yellow-400/50 transition-colors duration-500 shadow-lg">
                                    {/* Poster Image */}
                                    <img
                                        src={reward.image}
                                        alt={language === 'th' ? reward.titleTh : reward.titleEn}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

                                    {/* Content */}
                                    <div className="absolute bottom-0 left-0 w-full p-4">
                                        {/* Category Badge */}
                                        <span className="inline-block px-2 py-0.5 bg-yellow-400/20 text-yellow-400 text-[10px] font-bold uppercase tracking-wider rounded-full mb-2 backdrop-blur-sm border border-yellow-400/30">
                                            {t(`reward_category_${reward.category}`)}
                                        </span>

                                        <h3 className="text-base md:text-lg font-bold text-white leading-tight mb-1 truncate">
                                            {language === 'th' ? reward.titleTh : reward.titleEn}
                                        </h3>

                                        {/* Provider */}
                                        <p className="text-gray-400 text-xs mb-3 truncate">
                                            {t('reward_by')} <span className="text-gray-300">{language === 'th' ? reward.providerTh : reward.providerEn}</span>
                                        </p>

                                        {/* Price and Type Row */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] text-gray-400 uppercase">{t('reward_unit')}</span>
                                                <span className="text-xl font-black text-yellow-400">{reward.price}</span>
                                            </div>
                                            <div className="px-3 py-1.5 rounded-lg bg-yellow-400 text-black text-[10px] font-bold uppercase">
                                                {t(`reward_type_${reward.type}`)}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {filteredRewards.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-gray-500">{language === 'th' ? 'ไม่พบรางวัลในหมวดหมู่นี้' : 'No rewards found in this category'}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Rewards;
