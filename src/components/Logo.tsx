import { logo } from '../data/logos'

type Props = { name: string; size?: number; decorative?: boolean }

/** Brand mark in its own colour; monochrome marks follow the text colour. */
export default function Logo({ name, size = 24, decorative = false }: Props) {
  const l = logo(name)
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': l.n })}
    >
      <path d={l.d} fill={l.c ?? 'currentColor'} />
    </svg>
  )
}
