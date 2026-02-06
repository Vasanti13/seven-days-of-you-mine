import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';

interface DayNavigationProps {
  currentDay: number;
  totalDays?: number;
  title: string;
}

const DayNavigation = ({ currentDay, totalDays = 7, title }: DayNavigationProps) => {
  const navigate = useNavigate();
  
  const prevRoute = currentDay === 1 ? '/' : `/day${currentDay - 1}`;
  const nextRoute = currentDay < totalDays ? `/day${currentDay + 1}` : null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 py-3">
      <div className="flex items-center justify-between max-w-lg mx-auto">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate(prevRoute)}
          className="w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center shadow-md border border-border"
        >
          <ChevronLeft className="w-5 h-5 text-foreground" />
        </motion.button>
        
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-primary fill-primary" />
          <span className="font-handwritten text-lg text-foreground">
            Day {currentDay}
          </span>
          <Heart className="w-4 h-4 text-primary fill-primary" />
        </div>
        
        {nextRoute ? (
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate(nextRoute)}
            className="w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center shadow-md border border-border"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </motion.button>
        ) : (
          <div className="w-10" />
        )}
      </div>
    </div>
  );
};

export default DayNavigation;
