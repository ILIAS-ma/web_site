import React from 'react';
import { motion } from 'motion/react';
import ShinyText from './ShinyText';

interface AceternityCardProps {
  title: string;
  description: string;
  gradientColors?: string[];
  href?: string;
  className?: string;
}

export const AceternityCard: React.FC<AceternityCardProps> = ({
  title,
  description,
  gradientColors = ['#8B5CF6', '#3B82F6'],
  href,
  className = ''
}) => {
  const CardContent = (
    <motion.div
      className={`bg-black/90 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:border-white/20 transition-all duration-300 group cursor-pointer ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      style={{
        background: 'linear-gradient(135deg, rgba(0,0,0,0.9) 0%, rgba(20,20,20,0.9) 100%)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.05)'
      }}
    >
      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-300 transition-colors duration-300">
          <ShinyText text={title} speed={2} />
        </h3>
        <p className="text-gray-300 text-sm leading-relaxed mb-4">
          {description}
        </p>
      </div>
      
      {/* Gradient Visual Element */}
      <div className="h-32 relative overflow-hidden">
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            background: `linear-gradient(90deg, ${gradientColors[0]} 0%, ${gradientColors[1]} 100%)`,
            filter: 'blur(1px)'
          }}
        />
        <div
          className="absolute inset-0 w-full h-full opacity-80"
          style={{
            background: `linear-gradient(90deg, ${gradientColors[0]} 0%, ${gradientColors[1]} 100%)`,
          }}
        />
        
        {/* Overlay effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        
        {/* Animated particles effect */}
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 3) * 20}%`,
              }}
              animate={{
                y: [0, -10, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 2 + i * 0.3,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block">
        {CardContent}
      </a>
    );
  }

  return CardContent;
};

