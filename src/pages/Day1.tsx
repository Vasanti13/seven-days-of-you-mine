import { motion } from 'framer-motion';
import DayNavigation from '@/components/DayNavigation';

const stickers = ['😤', '🙄', '💀', '🤡', '❤️‍🔥', '😭', '🥰', '💅'];

const Day1 = () => {
  return (
    <div className="scrapbook-page min-h-screen pb-20">
      <DayNavigation currentDay={1} title="How Did You Even Get Me? 🤨" />

      <div className="pt-16 px-5 max-w-lg mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 mt-4"
        >
          <h1 className="text-4xl sm:text-5xl font-handwritten text-primary mb-2">
            Day 1
          </h1>
          <h2 className="text-2xl sm:text-3xl font-handwritten text-foreground">
            "How Did You Even Get Me? 🤨"
          </h2>
        </motion.div>

        {/* Roast Card */}
        <motion.div
          initial={{ opacity: 0, rotate: -2 }}
          animate={{ opacity: 1, rotate: -1 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-xl p-6 shadow-lg border border-border mb-6 relative"
        >
          <div className="absolute -top-3 left-6 bg-secondary px-3 py-1 rounded-full">
            <span className="font-handwritten text-sm text-secondary-foreground">exhibit A</span>
          </div>
          <p className="font-body text-foreground text-lg leading-relaxed mt-2">
            Honestly Piyush… Kab aur kaise tum meri life mein permanent entry le liye… 
            mujhe abhi tak samajh nahi aaya.
          </p>
          <p className="font-handwritten text-xl text-primary mt-4">
            No invitation. No permission. Bas vibes aur audacity. 🤷‍♀️
          </p>
        </motion.div>

        {/* Animated stickers */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {stickers.map((sticker, i) => (
            <motion.span
              key={i}
              className="text-3xl"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.1, type: 'spring', bounce: 0.6 }}
              whileHover={{ scale: 1.3, rotate: 15 }}
            >
              {sticker}
            </motion.span>
          ))}
        </div>

        {/* Roast List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-card rounded-xl p-6 shadow-lg border border-border mb-6"
          style={{ transform: 'rotate(1deg)' }}
        >
          <h3 className="font-handwritten text-2xl text-primary mb-4">
            Jo cheezein main tolerate karti hoon: 💅
          </h3>
          <ul className="space-y-3">
            {[
              'Tumhara "5 minute" jo 45 minute ka hota hai ⏰',
              'Mera khana chura ke usse "sharing is caring" bolna 🍕',
              'Tumhare bekar jokes pe mujhe kyu hassi aati hai 😭',
              'Random facts yaad hain but important dates bhool jaate ho 🧠',
              'Woh smile. Haan wahi. Bahut irritating hai. 😌',
            ].map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + i * 0.15 }}
                className="flex items-start gap-3 font-body text-foreground"
              >
                <span className="text-primary mt-0.5">♡</span>
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="text-center"
        >
          <p className="font-handwritten text-xl text-muted-foreground">
            Par thik hai. Pakad liya tumne mujhe. Khush? 😌
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Day1;
