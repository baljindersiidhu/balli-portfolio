import Magnet from '../reactbits/Magnet'
import Button from './Button'

/**
 * The primary CTA, wrapped in React Bits <Magnet>. Magnet ignores touch input
 * and honours prefers-reduced-motion; it moves a wrapper with transform only,
 * so the link keeps its hit area, focus ring and keyboard behaviour.
 */
export default function MagneticButton({ magnet = {}, wrapperClassName = '', ...props }) {
  return (
    <Magnet
      padding={60}
      magnetStrength={5}
      maxOffset={12}
      tilt={0}
      wrapperClassName={wrapperClassName}
      {...magnet}
    >
      <Button {...props} />
    </Magnet>
  )
}
