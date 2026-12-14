import type { CastMember } from '../../data/cast'
import { Noise } from '../characters/Noise'
import { Tuni } from '../characters/Tuni'

/** Character portrait on its white card, like "Meet the cast" in the guide. */
export function CastPortrait({ member, size = 180 }: { member: CastMember; size?: number }) {
  if (member.id === 'tuni') return <Tuni size={size} tune={0.6} />
  if (member.id === 'noise') return <Noise size={size * 0.95} />
  return <img src={member.image} alt={`${member.name}, ${member.role}`} className="h-auto w-auto object-contain" style={{ height: size * 1.12 }} loading="lazy" decoding="async" />
}

export function CastCard({ member }: { member: CastMember }) {
  return (
    <article className="card lift group flex h-full flex-col items-center px-5 pb-7 pt-8 text-center" style={{ ['--ground' as string]: '#E6E2EA', background: '#FFFFFF', color: '#1D1B3A', boxShadow: '0 6px 0 var(--card-depth, #D9530A)' }}>
      <div className="grid h-[13.5rem] place-items-end transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-translate-y-1.5 group-hover:rotate-[-2deg]">
        <CastPortrait member={member} />
      </div>
      <h3 className="mt-4 text-h3">{member.name}</h3>
      <span className="mt-2 rounded-lg bg-[#FFE9DA] px-2.5 py-1 text-[0.85rem] font-extrabold text-[#D9530A]">{member.role}</span>
      <p className="mt-3 text-[0.98rem] font-semibold leading-relaxed text-[#3d3a5c]">{member.short}</p>
    </article>
  )
}
