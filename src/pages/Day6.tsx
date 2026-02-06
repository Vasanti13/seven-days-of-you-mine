import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DayNavigation from '@/components/DayNavigation';
import handsPhoto from '@/assets/hands-holding.jpeg';

const clauses = [
  { text: "Roz good morning text compulsory hai. No exceptions.", checked: false },
  { text: "Khana share karna mandatory hai. Tumhari plate humari plate hai.", checked: false },
  { text: "Reply time 10 minute se zyada nahi hona chahiye (unless behosh ho).", checked: false },
  { text: "Compliments minimum 3x daily. Bad hair days pe aur zyada.", checked: false },
  { text: "'I'm fine' ka matlab kabhi fine nahi hota. Snacks leke aao.", checked: false },
  { text: "Mood swings tolerate karne honge. Yeh non-negotiable hai.", checked: false },
  { text: "Random forehead kisses legally binding form of affection hain.", checked: false },
  { text: "Random hugs bina notice ke dene honge. Mandatory.", checked: false },
  { text: "Forever upgrade mandatory hai. Yeh contract permanent hai. 💍", checked: false },
];

const Day6 = () => {
  const [checkedClauses, setCheckedClauses] = useState<Set<number>>(new Set());
  const [allSigned, setAllSigned] = useState(false);

  const toggleClause = (index: number) => {
    setCheckedClauses((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }

      if (newSet.size === clauses.length) {
        setTimeout(() => setAllSigned(true), 500);
      }
      return newSet;
    });
  };

  return (
    <div className="scrapbook-page min-h-screen pb-20">
      <DayNavigation currentDay={6} title="Terms & Conditions 📜" />

      <div className="pt-16 px-5 max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 mt-4"
        >
          <h1 className="text-4xl sm:text-5xl font-handwritten text-primary mb-2">Day 6</h1>
          <h2 className="text-2xl sm:text-3xl font-handwritten text-foreground">
            "Terms & Conditions of Dating Me 📜"
          </h2>
          <p className="font-body text-muted-foreground text-sm mt-2">
            Dhyan se padho. Sab check karo. ✍️
          </p>
        </motion.div>

        {/* Small taped photo */}
        <motion.div
          initial={{ opacity: 0, rotate: -5 }}
          animate={{ opacity: 1, rotate: -3 }}
          transition={{ delay: 0.2 }}
          className="float-right ml-4 mb-4 w-24 relative"
        >
          <div className="tape-effect">
            <img
              src={handsPhoto}
              alt="Our hands"
              className="w-full rounded shadow-md"
            />
          </div>
          <AnimatePresence>
            {allSigned && (
              <motion.div
                className="absolute -top-2 -right-2 bg-primary text-primary-foreground font-handwritten text-xs px-2 py-1 rounded"
                initial={{ scale: 3, opacity: 0, rotate: -20 }}
                animate={{ scale: 1, opacity: 1, rotate: -10 }}
                transition={{ type: 'spring', bounce: 0.5 }}
              >
                APPROVED by Vasantiiiii 💋
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Contract */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-xl p-5 shadow-lg border border-border"
        >
          <div className="border-b border-border pb-3 mb-4">
            <h3 className="font-handwritten text-xl text-primary text-center">
              📜 Official Relationship Contract 📜
            </h3>
            <p className="font-body text-xs text-muted-foreground text-center mt-1">
              Effective: Forever | Expires: Kabhi nahi
            </p>
          </div>

          <div className="space-y-3">
            {clauses.map((clause, i) => (
              <motion.label
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="flex items-start gap-3 cursor-pointer group"
                onClick={() => toggleClause(i)}
              >
                <motion.div
                  className={`mt-0.5 w-5 h-5 rounded border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
                    checkedClauses.has(i)
                      ? 'bg-primary border-primary'
                      : 'border-border group-hover:border-primary/50'
                  }`}
                  whileTap={{ scale: 0.8 }}
                >
                  {checkedClauses.has(i) && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-primary-foreground text-xs"
                    >
                      ✓
                    </motion.span>
                  )}
                </motion.div>
                <span className={`font-body text-sm leading-relaxed transition-colors ${
                  checkedClauses.has(i) ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  <span className="text-primary font-bold">§{i + 1}.</span> {clause.text}
                </span>
              </motion.label>
            ))}
          </div>

          {/* Progress */}
          <div className="mt-4 pt-3 border-t border-border">
            <div className="flex justify-between text-xs font-body text-muted-foreground mb-1">
              <span>Agreement progress</span>
              <span>{checkedClauses.size}/{clauses.length}</span>
            </div>
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                animate={{ width: `${(checkedClauses.size / clauses.length) * 100}%` }}
                transition={{ type: 'spring', damping: 15 }}
              />
            </div>
          </div>
        </motion.div>

        {/* Signed message */}
        <AnimatePresence>
          {allSigned && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="text-center mt-8"
            >
              <div className="stamp-badge mx-auto mb-4">
                CONTRACT SIGNED ✓
              </div>
              <p className="font-handwritten text-xl text-primary mb-2">
                Koi wapsi nahi. Agree kar liya. Evidence mere paas hai. 📸
              </p>
              <p className="font-handwritten text-lg text-muted-foreground">
                Signed,<br />
                Future Mrs. (maybe) 👀
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Day6;
