 'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
const links=[['/','Beranda'],['/gunung','Katalog Gunung'],['/tentang','Tentang'],['/kontak','Kontak']];
export default function Navbar(){const path=usePathname();return <header className="sticky top-0 bg-white border-b border-slate-200 z-10"><nav className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3 p-5"><Link href="/" className="font-bold text-xl">ExploreGunung</Link><div className="flex flex-wrap gap-2">{links.map(([href,text])=><Link key={href} href={href} className={'px-3 py-2 rounded-lg text-sm '+((href==='/'?path==='/':path===href||path.startsWith(href+'/'))?'bg-slate-900 text-white':'hover:bg-slate-100')}>{text}</Link>)}</div></nav></header>}