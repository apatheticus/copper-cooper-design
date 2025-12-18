/**
 * TextReveal - Character/word reveal animation component
 * Per Constitution Principle II: Animation Standards
 *
 * Animates text by revealing characters or words sequentially.
 * Perfect for headlines and attention-grabbing text.
 *
 * @example
 * <TextReveal type="words" staggerDelay={0.05}>
 *   Welcome to Copper Cooper
 * </TextReveal>
 */

import { motion, useReducedMotion, useInView } from 'framer-motion'
import { useMemo, useRef } from 'react'

import { easings, durations } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { JSX, ReactNode } from 'react'

export interface TextRevealProps {
  /** Text content to animate (string or ReactNode for simple text) */
  children: ReactNode
  /** Reveal type: characters or words */
  type?: 'characters' | 'words'
  /** Delay between each character/word in seconds */
  staggerDelay?: number
  /** Animation duration for each element */
  duration?: number
  /** Initial delay before animation starts */
  delay?: number
  /** Trigger animation when in view */
  triggerOnce?: boolean
  /** Additional CSS classes */
  className?: string
}

/**
 * Split text into animatable segments
 */
function splitText(text: string, type: 'characters' | 'words'): { segment: string; key: string }[] {
  if (type === 'characters') {
    return text.split('').map((char, i) => ({
      segment: char === ' ' ? '\u00A0' : char, // Preserve spaces
      key: `char-${i}`,
    }))
  }

  return text.split(' ').map((word, i) => ({
    segment: word,
    key: `word-${i}`,
  }))
}

/**
 * TextReveal component for animated text reveals.
 * Splits text into characters or words and staggers their appearance.
 */
export function TextReveal({
  children,
  type = 'words',
  staggerDelay = 0.03,
  duration = durations.normal,
  delay = 0,
  triggerOnce = false,
  className,
}: TextRevealProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: triggerOnce, amount: 0.5 })

  // Convert children to string for splitting
  const textContent = useMemo(() => {
    if (typeof children === 'string') return children
    // For non-string children, try to extract text
    return String(children ?? '')
  }, [children])

  const segments = useMemo(() => splitText(textContent, type), [textContent, type])

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: isInView ? delay : 0,
      },
    },
    exit: {
      transition: {
        staggerChildren: staggerDelay,
        staggerDirection: -1,
      },
    },
  }

  const segmentVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        ease: easings.glass,
      },
    },
    exit: {
      opacity: 0,
      y: 20,
      transition: {
        duration,
        ease: easings.glass,
      },
    },
  }

  // Skip animation if user prefers reduced motion
  if (prefersReducedMotion) {
    return <span className={className}>{textContent}</span>
  }

  return (
    <motion.span
      ref={ref}
      className={cn('inline-flex flex-wrap', className)}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={containerVariants}
      aria-label={textContent}
    >
      {segments.map(({ segment, key }) => (
        <motion.span
          key={key}
          variants={segmentVariants}
          className={cn(type === 'words' && 'mr-[0.25em]')}
          aria-hidden="true"
        >
          {segment}
        </motion.span>
      ))}
    </motion.span>
  )
}

export default TextReveal
