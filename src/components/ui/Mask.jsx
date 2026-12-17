import { motion } from 'motion/react'
import { charRise, lineRise, viewport } from '../../lib/animations'
import { cn } from '../../lib/utils'

/**
 * Typeset lines that rise out of a mask, one after another.
 * `lines`: array of lines; each line is a string or an array of segments
 * `{ text, italic }`. Italic segments are set in Instrument Serif and animate
 * per character. Screen readers get the plain sentence once.
 */
export default function Mask({
  as: Tag = 'h2',
  lines,
  className,
  lineClassName,
  trigger = 'view', // 'view' | 'load'
  delay = 0,
  id,
  indent = [], // per-line left indent classes, for editorial staggering
}) {
  const plain = lines
    .map((l) => (typeof l === 'string' ? l : l.map((s) => s.text).join('')))
    .join(' ')
  const animateProps =
    trigger === 'load' ? { initial: 'hidden', animate: 'show' } : { initial: 'hidden', whileInView: 'show', viewport }

  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{plain}</span>
      <motion.span aria-hidden="true" className="block" {...animateProps}>
        {lines.map((line, i) => {
          const segs = typeof line === 'string' ? [{ text: line }] : line
          return (
            <span key={i} className={cn('block overflow-hidden pb-[0.08em] -mb-[0.08em]', indent[i])}>
              <motion.span className={cn('block', lineClassName)} variants={lineRise} custom={i + delay / 0.09}>
                {segs.map((seg, j) =>
                  seg.italic ? (
                    <span key={j} className="serif-i inline-block pr-[0.04em]">
                      {[...seg.text].map((ch, k) => (
                        <span key={k} className="inline-block overflow-hidden align-bottom">
                          <motion.span
                            className="inline-block"
                            variants={charRise}
                            custom={delay + i * 0.09 + 0.12 + k * 0.022}
                          >
                            {ch === ' ' ? ' ' : ch}
                          </motion.span>
                        </span>
                      ))}
                    </span>
                  ) : (
                    <span key={j}>{seg.text}</span>
                  ),
                )}
              </motion.span>
            </span>
          )
        })}
      </motion.span>
    </Tag>
  )
}
