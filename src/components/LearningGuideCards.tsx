import { ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { learningGuides } from '@/content/learningGuides';
import { propertyGuides } from '@/content/propertyGuides';

export function LearningGuideCards({ collection = 'hobson' }: { collection?: 'hobson' | 'property' }) {
  const guides = collection === 'hobson'
    ? learningGuides.map(guide => ({ ...guide, to: `/learn/guides/${guide.slug}`, category: 'Working with Hobson' }))
    : propertyGuides.map(guide => ({ ...guide, to: `/learn/${guide.slug}`, category: 'Property and software' }));
  return <div className="grid gap-6 md:grid-cols-2">
    {guides.map(guide => <Link key={guide.to} to={guide.to} aria-label={guide.title} className="group flex h-full flex-col rounded-2xl border border-border bg-background p-7 shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 sm:p-8">
      <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground"><BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />{guide.category}</div>
      <h3 className="mt-5 font-serif text-2xl leading-tight text-foreground">{guide.title}</h3>
      <p className="mt-4 flex-1 text-base leading-relaxed text-muted-foreground">{guide.description}</p>
      <div className="mt-7 flex items-center justify-between border-t border-border pt-5 text-sm font-medium text-primary">Read the guide<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></div>
    </Link>)}
  </div>;
}
