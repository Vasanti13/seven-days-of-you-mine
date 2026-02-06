import { useState } from 'react';
import { motion } from 'framer-motion';
import DayNavigation from '@/components/DayNavigation';
import elevatorPhoto from '@/assets/elevator-mirror.jpeg';

const badges = [
  { title: "47 Mood Swings Survived", emoji: "🎢", subtitle: "Gold Medal Holder" },
  { title: "Coffee Order Yaad Hai", emoji: "☕", subtitle: "PhD Level Achievement" },
  { title: "'I'm Fine' Handle Kiya", emoji: "🔥", subtitle: "Bomb Defusal Expert" },
  { title: "Shopping Trips Endure Kiye", emoji: "🛍️", subtitle: "Marathon Runner" },
  { title: "Mixed Signals Decoded", emoji: "📡", subtitle: "CIA Level Analyst" },
  { title: "Abhi Tak Bhaaga Nahi", emoji: "🏃", subtitle: "Brave Soul Certificate" },
];

const Day4 = () => {
  const [revealedBadges, setRevealedBadges] = useState<Set<number>>(new Set());

  const revealBadge = (index: number) => {
    setRevealedBadges((prev) => new Set(prev).add(index));
  };

  return (
    <div className="scrapbook-page min-h-screen pb-20">
      <DayNavigation currentDay={4} title="Certified Survivor 🏅" />

      <div className="pt-16 px-5 max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 mt-4"
        >
          <h1 className="text-4xl sm:text-5xl font-handwritten text-primary mb-2">Day 4</h1>
          <h2 className="text-2xl sm:text-3xl font-handwritten text-foreground">
            "Certified Piyush: Relationship Survivor 🏅"
          </h2>
          <p className="font-body text-muted-foreground text-sm mt-2">
            Tap karke apne badges unlock karo 🔓
          </p>
        </motion.div>

        {/* Small decorative photo */}
        <motion.div
          initial={{ opacity: 0, rotate: 5 }}
          animate={{ opacity: 1, rotate: 3 }}
          transition={{ delay: 0.3 }}
          className="mx-auto w-32 h-40 mb-6"
        >
          <div className="polaroid-frame h-full">
            <img src={elevatorPhoto} alt="Us" className="w-full h-full object-cover" />
          </div>
        </motion.div>

        {/* Badge Grid */}
        <div className="grid grid-cols-2 gap-4">
          {badges.map((badge, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + i * 0.1, type: 'spring' }}
              onClick={() => revealBadge(i)}
              className="cursor-pointer"
            >
              {revealedBadges.has(i) ? (
                <motion.div
                  className="bg-card rounded-xl p-4 shadow-lg border-2 border-primary text-center relative overflow-hidden"
                  initial={{ rotateY: 90 }}
                  animate={{ rotateY: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Stamp effect */}
                  <motion.div
                    className="absolute top-1 right-1 text-xs font-handwritten text-primary border border-primary rounded px-1 opacity-70"
                    initial={{ scale: 3, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.7 }}
                    transition={{ delay: 0.2, duration: 0.3 }}
                    style={{ transform: 'rotate(-15deg)' }}
                  >
                    APPROVED
                  </motion.div>
                  <span className="text-4xl block mb-2">{badge.emoji}</span>
                  <h3 className="font-handwritten text-lg text-primary leading-tight">
                    {badge.title}
                  </h3>
                  <p className="font-body text-xs text-muted-foreground mt-1">
                    {badge.subtitle}
                  </p>
                </motion.div>
              ) : (
                <div className="bg-muted rounded-xl p-4 text-center border-2 border-dashed border-border">
                  <span className="text-4xl block mb-2">🔒</span>
                  <p className="font-handwritten text-sm text-muted-foreground">Tap to reveal</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-center font-handwritten text-xl text-primary mt-8"
        >
          Har ek badge earned hai. Respect. 🫡
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="text-center mt-4"
        >
          <div className="stamp-badge mx-auto">
            GOOD BOYFRIEND MATERIAL ✓
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Day4;
