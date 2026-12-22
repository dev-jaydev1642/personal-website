import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useTranslation } from '../i18n/LanguageContext'

const SHARES = [0, 10, 50, 100]
const DOTS = 10
const SECONDS = 4
const LEGACY = 'M100 150 H165 C190 150 180 65 215 65 H285 C320 65 310 150 335 150 H350'
const MODERN = 'M100 150 H165 C190 150 180 235 215 235 H285 C320 235 310 150 335 150 H350'

// Spread the dots of the new service evenly between the others.
const usesNew = (i, share) => Math.floor(((i + 1) * share) / 100) > Math.floor((i * share) / 100)

function Node({ x, y, w, title, className, children }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 24} width={w} height={48} rx={9} className={`fill-card ${className}`} strokeWidth={1.5} />
      <text x={x} y={children ? y - 3 : y + 5} textAnchor="middle" className="fill-ink text-[14px] font-medium">{title}</text>
      {children && <text x={x} y={y + 15} textAnchor="middle" className="fill-soft font-mono text-[13px]">{children}</text>}
    </g>
  )
}

export default function TrafficDemo() {
  const { t } = useTranslation()
  const [share, setShare] = useState(10)

  return (
    <Card className="bg-card/50 rounded-2xl p-5 sm:px-6 shadow-none">
      <h2 className="text-lg font-bold text-ink">{t('demo.title')}</h2>
      <p className="mt-1 text-soft text-[15px]">{t('demo.hint')}</p>

      <svg viewBox="0 34 440 232" className="w-full my-2" role="img" aria-label={`${t('demo.modern')} ${share}%, ${t('demo.legacy')} ${100 - share}%`}>
        <path d={LEGACY} fill="none" strokeWidth={2} className={share < 100 ? 'stroke-coral/50' : 'stroke-line'} />
        <path d={MODERN} fill="none" strokeWidth={2} className={share > 0 ? 'stroke-green/50' : 'stroke-line'} />
        <g key={share} className="motion-reduce:hidden">
          {Array.from({ length: DOTS }, (_, i) => {
            const modern = usesNew(i, share)
            return (
              <circle key={i} r={5} className={modern ? 'fill-green' : 'fill-coral'}>
                <animateMotion dur={`${SECONDS}s`} begin={`${(-i * SECONDS) / DOTS}s`} repeatCount="indefinite" path={modern ? MODERN : LEGACY} />
              </circle>
            )
          })}
        </g>
        <Node x={52} y={150} w={96} title={t('demo.client')} className="stroke-blue" />
        <Node x={250} y={65} w={132} title={t('demo.legacy')} className={share < 100 ? 'stroke-coral' : 'stroke-line'}>{`${100 - share}%`}</Node>
        <Node x={250} y={235} w={132} title={t('demo.modern')} className={share > 0 ? 'stroke-green' : 'stroke-line'}>{`${share}%`}</Node>
        <Node x={390} y={150} w={92} title={t('demo.data')} className="stroke-blue" />
        <circle cx={165} cy={150} r={9} className="fill-amber" />
        <text x={174} y={194} textAnchor="end" className="fill-amber font-mono text-[13px]">{t('demo.flag')}</text>
      </svg>

      <ToggleGroup type="single" variant="outline" value={String(share)} onValueChange={(v) => v && setShare(Number(v))} aria-label={t('demo.group')} className="grid grid-cols-4 gap-2">
        {SHARES.map((s) => (
          <ToggleGroupItem key={s} value={String(s)} className="h-11 rounded-lg font-mono text-ink data-[state=on]:bg-amber data-[state=on]:border-amber data-[state=on]:text-on">
            {s}%
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <p className="mt-3 text-[15px] text-ink" role="status">{t(`demo.states.${share}`)}</p>
    </Card>
  )
}
