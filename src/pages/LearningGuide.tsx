import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowDown, ArrowLeft, ArrowUp, BookOpen } from 'lucide-react';
import { GlobalHeader } from '@/components/GlobalHeader';
import { learningGuides } from '@/content/learningGuides';
import NotFound from './NotFound';

function renderInline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith('**') && part.endsWith('**')
      ? <strong key={index} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>
      : part,
  );
}

export default function LearningGuide() {
  const { slug } = useParams();
  const guide = learningGuides.find(item => item.slug === slug);
  if (!guide) return <NotFound />;
  const url = `https://hobsonschoice.ai/learn/guides/${guide.slug}`;
  const schema = { '@context': 'https://schema.org', '@type': 'Article', headline: guide.title, description: guide.description, mainEntityOfPage: url, author: { '@type': 'Organization', name: 'Hobson AI' } };
  return <div className="min-h-screen bg-background text-foreground">
    <Helmet>
      <title>{guide.title} | Hobson AI</title>
      <meta name="description" content={guide.description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={guide.title} />
      <meta property="og:description" content={guide.description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="article" />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
    <GlobalHeader />
    <main id="guide-top">
      <header className="border-b border-border bg-wash">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
          <Link to="/learn/tutorials" className="inline-flex items-center gap-2 text-sm text-primary underline-offset-4 hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Useful guides</Link>
          <p className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground"><BookOpen className="h-4 w-4" aria-hidden="true" />Working with Hobson</p>
          <h1 className="mt-5 max-w-3xl text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">{guide.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{guide.introduction}</p>
          {guide.reviewMessage && <aside aria-label={guide.reviewMessage.title} className="mt-8 max-w-3xl rounded-2xl border border-statement-rule bg-gradient-to-br from-statement to-statement-end p-6 sm:p-8">
            <h2 className="font-serif text-2xl leading-tight sm:text-3xl">{guide.reviewMessage.title}</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-foreground">{guide.reviewMessage.text}</p>
          </aside>}
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:py-16 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="In this guide" className="self-start rounded-2xl border border-border bg-wash p-6 lg:sticky lg:top-28">
          <h2 className="text-sm font-semibold">In this guide</h2>
          <ol className="mt-5 space-y-4 text-sm leading-relaxed">{guide.sections.map(section => <li key={section.id}><a href={`#${section.id}`} className="text-muted-foreground underline-offset-4 hover:text-primary hover:underline">{section.title}</a></li>)}</ol>
        </nav>
        <article className="min-w-0 max-w-3xl">
          <p className="mb-10 border-l-2 border-primary pl-5 text-sm leading-6 text-muted-foreground">{guide.exampleNotice ?? 'The examples below are adapted from the supplied guide. Property addresses and people’s names have been removed. They explain the checks, not actions you can take on this page.'}</p>
          {guide.sections.map(section => <section key={section.id} id={section.id} className="mb-12 scroll-mt-28 border-b border-border pb-12 last:mb-0">
            {section.eyebrow && <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary">{section.eyebrow}</p>}
            <h2 className="mb-6 font-serif text-3xl leading-tight">{section.title}</h2>
            {section.paragraphHeading && <h3 className="mb-3 text-base font-semibold">{section.paragraphHeading}</h3>}
            {section.paragraphs.map(text => <p key={text} className="mb-4 text-base leading-8 text-muted-foreground">{renderInline(text)}</p>)}
            {section.blockFlow && <figure aria-label={section.blockFlow.title} className="my-8 rounded-2xl border border-statement-rule bg-gradient-to-br from-statement to-statement-end p-5 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Illustrative Responsibility</p>
              <h3 className="mt-3 font-serif text-2xl leading-tight">{section.blockFlow.title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{section.blockFlow.introduction}</p>
              <ol aria-label={`${section.blockFlow.title} Instruction Blocks`} className="mx-auto mt-7 max-w-lg">
                {section.blockFlow.steps.map((step, index) => <li key={`${step.block}-${index}`}>
                  <div className="rounded-xl border border-border bg-background p-5 shadow-sm">
                    <div className="flex items-start gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-wash text-xs font-semibold" aria-hidden="true">{index + 1}</span><h4 className="pt-0.5 text-base font-semibold leading-6">{step.block}</h4></div>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{step.text}</p>
                    {step.parallel && <div className="mt-4 grid gap-3 sm:grid-cols-2" aria-label="Parallel communications">
                      {step.parallel.map(communication => <div key={communication.recipient} className="rounded-lg border border-border bg-wash p-4">
                        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Send communication</p>
                        <h5 className="mt-2 font-semibold">{communication.recipient}</h5>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">{communication.text}</p>
                      </div>)}
                    </div>}
                    {step.gate && <p className="mt-4 border-t border-border pt-4 text-sm font-medium leading-6">{step.gate}</p>}
                  </div>
                  {index < section.blockFlow.steps.length - 1 && <div className="flex h-9 items-center justify-center" aria-hidden="true"><ArrowDown className="h-5 w-5 text-muted-foreground" /></div>}
                </li>)}
              </ol>
              <figcaption className="mt-7 border-t border-statement-rule pt-5 text-sm leading-7 text-muted-foreground">{section.blockFlow.caption}</figcaption>
            </figure>}
            {section.image && <figure className="my-8 overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
              <img src={section.image.src} alt={section.image.alt} loading="lazy" className="h-auto w-full" />
              <figcaption className="border-t border-border bg-wash p-5 text-sm leading-6 text-muted-foreground">
                <p>{section.image.caption}</p>
                <a href={section.image.src} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-medium text-primary underline underline-offset-4">Open builder image full size<span className="sr-only"> (opens in a new tab)</span></a>
              </figcaption>
            </figure>}
            {section.example && <aside aria-label={section.example.title} className="my-7 rounded-2xl border border-statement-rule bg-gradient-to-br from-statement to-statement-end p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Example</p>
              <h3 className="mt-3 text-lg font-semibold leading-snug">{section.example.title}</h3>
              <p className="mt-4 text-base leading-7 text-foreground">{section.example.finding}</p>
              <div className="mt-5 border-t border-statement-rule pt-5"><p className="text-sm font-semibold">Reasoning</p><ul className="mt-3 list-disc space-y-3 pl-5 text-sm leading-7 text-muted-foreground">{section.example.reasoning.map(text => <li key={text}>{renderInline(text)}</li>)}</ul></div>
            </aside>}
            {section.actionTable && <dl className="mt-6 divide-y divide-border rounded-2xl border border-border px-5 sm:px-6">{section.actionTable.map(action => <div key={action.label} className="grid gap-2 py-5 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-6"><dt className="font-semibold">{action.label}</dt><dd className="text-base leading-7 text-muted-foreground">{action.description}{action.link && <Link to={action.link.to} className="mt-3 block font-medium text-primary underline underline-offset-4">{action.link.label}</Link>}</dd></div>)}</dl>}
            {section.actions && <div className="mt-7"><h3 className="font-semibold">What you can do</h3><ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-7 text-muted-foreground">{section.actions.map(text => <li key={text}>{renderInline(text)}</li>)}</ul></div>}
          </section>)}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-5 text-sm text-primary"><Link to="/learn/tutorials" className="inline-flex items-center gap-2 underline-offset-4 hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Useful guides</Link><a href="#guide-top" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">Back to top<ArrowUp className="h-4 w-4" aria-hidden="true" /></a></div>
        </article>
      </div>
    </main>
  </div>;
}
