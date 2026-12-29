interface BrandMarkProps {
  className?: string
}

export default function BrandMark({ className = '' }: BrandMarkProps) {
  return (
    <img
      src="/brand/agrinova-mark.webp"
      alt=""
      aria-hidden="true"
      width={320}
      height={320}
      className={`brand-mark ${className}`}
    />
  )
}
