import { useState } from 'react'
import { motion } from 'framer-motion'

export function FlipButton({ text1, text2, className, onClick }:{text1: string, text2: string, className?: string, onClick?: () => void}) {
  const [show, setShow] = useState(false)
  const flipVariants = {
    one: {
      rotateX: 0,
      backgroundColor: '#9e1a2a', // brand-red
      color: '#ffffff',
    },
    two: {
      rotateX: 180,
      backgroundColor: '#f4f4f5',
      color: '#18181b',
    },
  }

  return (
      <div className={`w-full max-w-[270px] relative ${className}`}>
        <motion.button
          type="button"
          className="w-full cursor-pointer px-10 py-5 font-black text-lg relative overflow-hidden btn-thick shadow-2xl"
          style={{
            borderRadius: 999,
          }}
          onClick={() => {
            setShow(!show);
            if (onClick) onClick();
          }}
          animate={show ? 'two' : 'one'}
          variants={flipVariants}
          transition={{ duration: 0.6, type: 'spring' }}
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
        >
          <motion.div
            className="relative z-10"
            animate={{ rotateX: show ? 180 : 0 }}
            transition={{ duration: 0.6, type: 'spring' }}
          >
            {show ? text1 : text2}
          </motion.div>
        </motion.button>
      </div>
  );
};
