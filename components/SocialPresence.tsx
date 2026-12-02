import Link from 'next/link';
import { ArrowUpRight, Camera } from 'lucide-react';
import { socialLinks } from '@/data/portfolio';
import SocialAvatar from '@/components/SocialAvatar';

const profiles = [
  {
    platform: 'YouTube',
    name: 'Axois24',
    id: '@Axois24',
    image: '/images/social-avatars/youtube.webp',
    url: socialLinks.youtube,
    stats: [
      { value: '6.04K', label: 'Subscribers' },
      { value: '87', label: 'Videos' },
    ],
    description: 'Videos, stories, and things I enjoy sharing.',
  },
  {
    platform: 'Instagram',
    name: 'हियान जोंग राई (तिलुङ)',
    id: '@_hatterika',
    image: '/images/social-avatars/instagram.webp',
    url: socialLinks.instagram,
    stats: [
      { value: '3', label: 'Posts' },
      { value: '162', label: 'Followers' },
      { value: '165', label: 'Following' },
    ],
    description: '“Sólo quiero ser feliz.”',
  },
  {
    platform: 'TikTok',
    name: 'haterikkaaaaa',
    id: '@_haterikkaaaaa',
    image: '/images/social-avatars/tiktok.webp',
    url: socialLinks.tiktok,
    stats: [
      { value: '10', label: 'Followers' },
      { value: '9', label: 'Following' },
      { value: '99', label: 'Likes' },
    ],
    description: 'Just want to showcase some stories.',
  },
  {
    platform: 'Pinterest',
    name: 'Hiyanjong Rai',
    id: 'HiyanjongRai',
    image: '/images/social-avatars/pinterest.webp',
    url: socialLinks.pinterest,
    stats: [
      { value: '21', label: 'Followers' },
      { value: '5', label: 'Following' },
      { value: '74.8K', label: 'Monthly views' },
    ],
    description: "Hi, I'm Hiyan Jong Rai. I'm from Nepal. I love to travel, collect memories, and be part of it.",
  },
  {
    platform: 'Facebook',
    name: 'हियान जोंग राई',
    id: 'ID 61573473294780',
    image: '/images/social-avatars/facebook.webp',
    url: socialLinks.facebook,
    stats: [{ value: '64', label: 'Friends' }],
    description: 'Posts, memories, and updates.',
  },
];

export default function SocialPresence() {
  const profileStyles: Record<string, { card: string; cover: string; name: string; muted: string; divider: string; button: string; avatarRing: string }> = {
    YouTube: { card: 'border-[#e5e5e5] bg-white text-neutral-950', cover: 'bg-[#f5f5f5] border-b border-[#e5e5e5]', name: 'text-neutral-950', muted: 'text-neutral-600', divider: 'border-[#eeeeee]', button: 'bg-[#cc0000] hover:bg-[#b00000]', avatarRing: 'border-white' },
    Instagram: { card: 'border-[#dedee2] bg-white text-neutral-950', cover: 'bg-gradient-to-r from-[#833ab4] via-[#e1306c] to-[#f77737]', name: 'text-neutral-950', muted: 'text-neutral-600', divider: 'border-[#eeeeee]', button: 'bg-[#d62976] hover:bg-[#bd1e67]', avatarRing: 'border-white ring-2 ring-[#d62976]' },
    TikTok: { card: 'border-[#25282c] bg-[#111318] text-white', cover: 'bg-[#202329]', name: 'text-white', muted: 'text-neutral-300', divider: 'border-[#30343a]', button: 'bg-[#fe2c55] hover:bg-[#e51f46]', avatarRing: 'border-[#111318] ring-2 ring-[#25f4ee]' },
    Pinterest: { card: 'border-[#e4e4e4] bg-white text-neutral-950', cover: 'bg-[#bd081c]', name: 'text-neutral-950', muted: 'text-neutral-600', divider: 'border-[#eeeeee]', button: 'bg-[#bd081c] hover:bg-[#a30718]', avatarRing: 'border-white' },
    Facebook: { card: 'border-[#d8dfea] bg-white text-[#1c1e21]', cover: 'bg-[#1877f2]', name: 'text-[#1c1e21]', muted: 'text-[#606770]', divider: 'border-[#e4e6eb]', button: 'bg-[#1877f2] hover:bg-[#166fe5]', avatarRing: 'border-white ring-2 ring-white' },
  };

  return (
    <section id="social" className="scroll-mt-24 border-b border-neutral-200 bg-white px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
      <div className="container-custom mx-auto space-y-10 sm:space-y-14">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4">
            <p className="editorial-label">02 — AROUND THE INTERNET</p>
            <h2 className="max-w-3xl text-3xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
              Things I make &amp; share<span className="text-neutral-400">.</span>
            </h2>
            <p className="max-w-2xl text-[15px] leading-relaxed text-neutral-600 sm:text-base">
              Travel stories, photos, reels, memes, and little moments from everyday life. Find me on the platforms you use.
            </p>
            <p className="text-xs text-neutral-500">Profile counts can change; visit an account for its latest numbers.</p>
          </div>
          <Link href="/moments" className="inline-flex w-fit items-center gap-2 border-b border-black pb-1 text-sm font-bold text-black transition-opacity hover:opacity-60">
            <Camera className="h-4 w-4" />
            Browse my moments
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {profiles.map((profile) => (
            <article
              key={profile.platform}
              className={`group relative flex min-h-[250px] flex-col overflow-hidden rounded-[26px] border shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${profileStyles[profile.platform].card}`}
            >
              <div aria-hidden="true" className={`h-12 shrink-0 ${profileStyles[profile.platform].cover}`} />
              <div className="flex flex-1 flex-col px-4 pb-4 pt-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className={`flex h-[58px] w-[58px] shrink-0 items-center justify-center overflow-hidden rounded-full border-[3px] bg-white ${profileStyles[profile.platform].avatarRing}`}>
                  <SocialAvatar platform={profile.platform} profileImage={profile.image} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className={`text-[9px] font-bold uppercase tracking-[0.14em] ${profileStyles[profile.platform].muted}`}>{profile.platform}</p>
                  <h3 className={`mt-0.5 truncate text-sm font-bold ${profileStyles[profile.platform].name}`}>{profile.name}</h3>
                  <p className={`mt-0.5 truncate text-[11px] ${profileStyles[profile.platform].muted}`}>{profile.id}</p>
                </div>
              </div>

              <div
                className={`mt-4 grid border-y py-3 ${profileStyles[profile.platform].divider}`}
                style={{ gridTemplateColumns: `repeat(${profile.stats.length}, minmax(0, 1fr))` }}
              >
                {profile.stats.map((stat) => (
                  <div key={stat.label} className="min-w-0 px-2 text-center first:pl-0 last:pr-0">
                    <p className={`truncate text-xs font-bold sm:text-sm ${profileStyles[profile.platform].name}`}>{stat.value}</p>
                    <p className={`mt-0.5 text-[9px] leading-tight sm:text-[10px] ${profileStyles[profile.platform].muted}`}>{stat.label}</p>
                  </div>
                ))}
              </div>

              <p className={`mt-3 line-clamp-2 min-h-8 text-xs leading-relaxed ${profileStyles[profile.platform].muted}`}>{profile.description}</p>
              <a
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-auto inline-flex h-9 items-center justify-center gap-2 rounded-full px-3 text-xs font-bold text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 ${profileStyles[profile.platform].button}`}
              >
                Follow
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
