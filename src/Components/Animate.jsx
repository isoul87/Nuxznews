import {motion} from 'motion/react'

export default function AnimatedArticle({children}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} // 4
      animate={{ opacity: 1, y: 0 }}  // 5
      exit={{ opacity: 0, y: -20 }}   // 6
      transition={{ duration: 0.7, ease: "easeOut" }} // 7
    >
      {children}
    </motion.div>
  )
}