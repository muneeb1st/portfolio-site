import type { Metadata } from 'next'
import { Manrope, Syne } from 'next/font/google'
import './globals.css'
import ChatbotLoader from '@/components/ChatbotLoader'

const bodyFont = Manrope({
  variable: '--font-body',
  subsets: ['latin'],
})

const displayFont = Syne({
  variable: '--font-display',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://muneeb1st.vercel.app'),
  title: 'Muneeb Ur Rehman | Full-Stack Developer',
  description:
    'Portfolio of Muneeb Ur Rehman, a CS student and full-stack developer building Next.js apps, Supabase-backed workflows, and practical AI automations.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Muneeb Ur Rehman | Full-Stack Developer',
    description:
      'Next.js, Supabase, Python, and AI automation projects by Muneeb Ur Rehman.',
    url: '/',
    siteName: 'Muneeb Ur Rehman Portfolio',
    type: 'website',
    images: [
      {
        url: 'https://ipditzvdtddpahizkbej.supabase.co/storage/v1/object/public/project-images/9b049257-2449-450c-9b0b-ae32ed6048f9.png',
        width: 1200,
        height: 760,
        alt: 'Muneeb Ur Rehman portfolio project preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muneeb Ur Rehman | Full-Stack Developer',
    description:
      'Next.js, Supabase, Python, and AI automation projects by Muneeb Ur Rehman.',
    images: ['https://ipditzvdtddpahizkbej.supabase.co/storage/v1/object/public/project-images/9b049257-2449-450c-9b0b-ae32ed6048f9.png'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': 'https://muneeb1st.vercel.app/#person',
        name: 'Muneeb Ur Rehman',
        url: 'https://muneeb1st.vercel.app',
        jobTitle: 'Full-Stack Developer & AI Automation Specialist',
        alumniOf: {
          '@type': 'EducationalOrganization',
          name: 'NFC Institute of Engineering and Technology, Multan',
        },
        sameAs: [
          'https://github.com/muneeb-ur-rehman-1st',
          'https://linkedin.com/in/muneeburrehman',
        ],
        knowsAbout: [
          'Next.js',
          'React',
          'TypeScript',
          'Tailwind CSS',
          'Python',
          'Supabase',
          'PostgreSQL',
          'AI Agents',
          'LLM Integration',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': 'https://muneeb1st.vercel.app/#website',
        url: 'https://muneeb1st.vercel.app',
        name: 'Muneeb Ur Rehman | Portfolio',
        author: {
          '@id': 'https://muneeb1st.vercel.app/#person',
        },
      },
    ],
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${bodyFont.variable} ${displayFont.variable} antialiased`} suppressHydrationWarning>
        <script
          id="schema-jsonld"
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <ChatbotLoader />
        {/* Paste this 1 line inside <body> in app/layout.tsx */}
        <script id="siem-lite-tracker" dangerouslySetInnerHTML={{__html:`(function(){try{if(window.__siem)return;window.__siem=1;var e='http://127.0.0.1:8787/api/ingest',l='',t=null;function s(){var p=location.pathname+location.search;if(p===l)return;l=p;var txt=document.title+' '+((document.querySelector('h1,h2')||{}).textContent||'');var st=/404|not found/i.test(txt)||!!document.querySelector('.next-error-h1')?404:200;fetch(e,{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain'},body:JSON.stringify({source:'www.muneeb1st.me',method:'GET',path:p,status:st,userAgent:navigator.userAgent,referrer:document.referrer||'-',timestamp:new Date().toISOString()})}).catch(function(){})}function q(){clearTimeout(t);t=setTimeout(s,120)}var h=history.pushState;history.pushState=function(){h.apply(this,arguments);q()};addEventListener('popstate',q);q()}catch(x){}})();`}} />
      </body>
    </html>
  )
}


