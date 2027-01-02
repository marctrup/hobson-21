import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { GlobalHeader } from '@/components/GlobalHeader';
import { LearningGuideCards } from '@/components/LearningGuideCards';

export default function LearnTutorials() {
  return <div className="min-h-screen bg-background text-foreground">
    <Helmet>
      <title>Useful guides | Hobson AI</title>
      <meta name="description" content="Practical written guides to working with Hobson: review paper timelines for an accurate record and build reusable Responsibilities for your work." />
      <link rel="canonical" href="https://hobsonschoice.ai/learn/tutorials" />
      <meta property="og:title" content="Useful guides | Hobson AI" />
      <meta property="og:description" content="Practical written guides to reviewing paper timelines and building reusable Responsibilities with Hobson." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://hobsonschoice.ai/learn/tutorials" />
      <meta name="twitter:card" content="summary" />
    </Helmet>
    <GlobalHeader />
    <main>
      <header className="border-b border-border bg-wash">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
          <Link to="/learn" className="inline-flex items-center gap-2 text-sm text-primary underline-offset-4 hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Back to Learn</Link>
          <h1 className="mt-7 font-serif text-4xl sm:text-5xl">Useful guides</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Practical guidance for working with me. Check your paper timelines for an accurate record, then turn the work you need into reusable Responsibilities.</p>
        </div>
      </header>
      <section aria-label="Useful guides" className="mx-auto max-w-6xl px-6 py-14 sm:py-20"><LearningGuideCards /></section>
    </main>
  </div>;
}
