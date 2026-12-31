import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';
import { GlobalHeader } from '@/components/GlobalHeader';
import { LearningGuideCards } from '@/components/LearningGuideCards';

export default function LearnGuides() {
  return <div className="min-h-screen bg-background text-foreground">
    <Helmet>
      <title>Useful information | Hobson AI</title>
      <meta name="description" content="Useful information on property records, lease management and choosing property software." />
      <link rel="canonical" href="https://hobsonschoice.ai/learn/guides" />
      <meta property="og:title" content="Useful information | Hobson AI" />
      <meta property="og:description" content="Useful reading on property records, lease management and choosing property software." />
      <meta property="og:url" content="https://hobsonschoice.ai/learn/guides" />
      <meta property="og:type" content="website" />
    </Helmet>
    <GlobalHeader />
    <main>
      <header className="border-b border-border bg-wash">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
          <Link to="/learn" className="inline-flex items-center gap-2 text-sm text-primary underline-offset-4 hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Back to Learn</Link>
          <h1 className="mt-7 font-serif text-4xl sm:text-5xl">Useful information</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Useful reading on property records, lease management and choosing the right software. Broader context for your property work, not just how to use Hobson.</p>
        </div>
      </header>
      <section aria-label="Useful information" className="mx-auto max-w-6xl px-6 py-14 sm:py-20"><LearningGuideCards collection="property" /></section>
    </main>
  </div>;
}
