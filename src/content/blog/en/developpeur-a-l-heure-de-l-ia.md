---
title: 'Being a developer in the age of AI: what changes, what keeps its value'
description: 'Productivity, code review, skills, junior hiring: what the 2026 studies really say about software development and AI, and how to adapt depending on your experience.'
date: 2026-12-31
---

Two stories dominate any discussion about the future of developers. The first announces the end of the profession: AI writes the code, and soon nobody will be needed to do it. The second insists that nothing much is changing, since AI is just one more tool after autocomplete and frameworks.

The data published in 2026 supports neither. Writing code is getting cheaper, which moves the value of the job towards what surrounds the code: **understanding the need, designing, checking and answering for the result**. That shift tends to favour experienced developers and makes it harder for beginners to get in.

## Usage has settled in, trust much less so

Stack Overflow's 2026 survey, with more than 30,000 responses from 169 countries, shows tools that have become part of daily work. **66% of respondents use a coding assistant or agent**, and only 17% use no AI tool at all. They find them most useful for implementation (74%) and for debugging or refactoring (66%).

Trust is not keeping pace. Nearly half of respondents rely on an AI answer when they can easily verify it. For an important decision, that falls to **6.6%**.

The gap describes the job today rather well: people are happy to delegate production, as long as they stay in control.

## Are we really going faster?

This is the most debated question, and the honest answer is that it is hard to measure.

The research organisation METR made an impression in 2025: experienced developers, working on open source projects they knew well, took **19% more time** with AI. A new experiment, published in February 2026, leans the other way:

- developers who had taken part in the first study took about 18% less time;
- newly recruited participants took about 4% less.

In both cases, the margin of error is wide enough to include no effect at all. METR also warns that its figures probably understate the gain, for a telling reason: a growing number of developers declined to take part, or held back certain tasks, because they no longer wanted to work without AI.

At team level, work by DORA, Google's research team on software delivery, associates AI adoption with higher throughput, but also with more instability. Teams ship more, and break more.

So the gain depends heavily on the task. A form, a mechanical migration or a throwaway script goes much faster. A subtle bug in an old system, whose rules exist only in three people's heads, far less so.

## The bottleneck has moved

When producing code takes less time, everything that comes after takes up more room. In a LeadDev survey of 377 engineers and engineering leaders:

- 45% name review capacity as the biggest drag on delivery;
- 38% say reviews have become slower, against 25% who find them faster;
- **only 26% say they fully understand the AI-generated code they review**.

The survey was run in partnership with CodeRabbit, which sells a review tool, and should be read with that in mind. It does match what DORA reports, using the term "verification tax" for the time spent checking what AI has produced.

Reviewing generated code is also a peculiar exercise. Clumsy code written by a person catches the eye: a poorly chosen name or a shaky structure signals doubt. A model's code is clean, well named and commented, even when it is wrong.

### An example: the discount code used once too often

Take an ordinary request: "limit this discount code to 100 uses". Here is a very plausible answer:

```ts
const coupon = await db.coupon.findUnique({ where: { code } });

if (!coupon || coupon.used >= coupon.maxUses) {
  throw new Error('Invalid discount code');
}

await db.coupon.update({
  where: { code },
  data: { used: { increment: 1 } },
});
```

The code is readable, and it will pass a simple test. Yet it has a flaw: if two customers check out at the same moment, both requests can read `99`, both pass the check, and the code is used 101 times.

The fix is to let the database check and increment in a single operation:

```sql
UPDATE coupon
SET used = used + 1
WHERE code = $1 AND used < max_uses
RETURNING id;
```

If no row comes back, the discount code is refused.

An agent can write this second version perfectly well, provided someone thinks to ask what happens when two people arrive at once. **Syntax is no longer the hard part. Knowing which question to ask still is.**

Then there are questions that technique cannot settle. What happens if the payment then fails? Does a cancelled order give a use back? The answer belongs to the business, and someone has to go and get it.

## What is losing value

Some skills are not disappearing, but they are no longer enough to set a developer apart:

- **knowing a syntax or an API by heart**, since the answer is within reach;
- **writing repetitive code**, such as forms, data conversions or basic operations on a table;
- **faithfully translating a mockup or a ticket**, when the request is already complete and unambiguous;
- **producing a lot**: volume of code was never a good measure, and it no longer means anything.

The most exposed profile is therefore someone who receives a detailed specification and hands back code, with no part in what comes before or after.

## What is gaining value

### Understanding the problem before solving it

A client request is rarely a specification. It contains contradictions, omissions and sometimes a solution already chosen for the wrong reasons. Listening, rephrasing and suggesting something simpler avoids building something useless very quickly. That risk grows with production speed.

### Designing

The data model, the boundaries between services and the choice of dependencies commit a project for years. An agent offers valid options, but it does not know the budget, the team that will maintain the code or the company's plans unless someone explains them.

### Checking

Reading code, writing tests that catch real defects and spotting an edge case are becoming core skills. Security is part of this: in tests by Veracode, a specialist vendor, generated code passed the checks only 62% of the time in autumn 2026, when no security instructions were given.

### Operating

Deploying, monitoring, diagnosing an outage, rolling back cleanly: the more code is shipped, the more this part matters. It takes knowledge of the real system, with its traffic, its history and its quirks.

### Knowing a field

A developer who understands accounting, logistics or healthcare will spot an absurd business rule that the code nevertheless applies perfectly. That knowledge comes from contact with users, and is rarely written down anywhere.

### Answering for the result

A model is neither contractually nor morally responsible. When data leaks or an invoice is wrong, someone has to be able to explain what happened and put it right. **You can delegate writing the code, not the responsibility.**

## The real concern: beginners

This is where the figures are most worrying. In France, a study involving the Banque de France, HEC Paris and INSEAD finds that permanent-contract hires of developers and IT engineers aged 21 to 29 were, in early 2026, around **42% below their November 2022 level**. In occupations less exposed to AI, the drop is around 11% for the same age group.

In the United States, Stanford's Digital Economy Lab measures a 19% gap in employment for 22 to 25 year-olds in highly exposed occupations, across all sectors, compared with young people in less exposed ones. Experienced workers show no comparable gap.

Neither study proves that AI is the cause. The French authors point out that rising interest rates and the post-Covid correction in the technology sector weighed on the same occupations at the same time. At Stanford, the gap remains once interest rates are taken into account, but the researchers describe their findings as descriptive, not as a demonstrated effect. Nor has the market ground to a halt: for 2026, Apec, the French employment agency for executives, forecast around 61,000 hires of IT professionals at that level in France, up 4%.

The feared mechanism is easy to understand, though. The tasks once given to a beginner, small fixes, simple screens, first tests, are precisely the ones an agent does best. And doing them was how people became experienced. **A company that stops training juniors today will struggle to find seniors in a few years.**

### Learning with AI, without learning less

An experiment published in early 2026 by Anthropic, the maker of Claude, offers a useful clue. Researchers asked 52 mostly junior developers to pick up an unfamiliar Python library, then take a quiz. Those with an AI assistant scored **50% on average, against 67% for the others**. The widest gap was on debugging, and the time saved was not statistically significant.

The sample is small, and the study only measures immediate learning. One detail still deserves attention: among those using AI, the ones who used it to understand, by asking conceptual questions or requesting explanations, scored far better than those who delegated everything to it.

## How to adapt

### If you are starting out

- **Keep some time without an assistant.** Spending twenty minutes hunting for an error on your own is not wasted time; it is how intuition is built.
- **Ask for explanations before solutions**, then check them against the official documentation.
- **Never submit code you could not explain.** A recruiter or a colleague will ask.
- **Take a project all the way to production**, with real users, even just a few. A demo no longer proves much; a service that has held up for six months does.
- **Learn to use these tools too.** In the first half of 2026, 20% of internship, work-study and first-job postings published in France on JobTeaser asked for AI skills, compared with 6% in 2022.

I have gathered more advice in [a post on the self-taught path](/en/blog/autodidacte-developpeur/).

### If you are experienced

- **Invest in guardrails**: fast tests, written conventions, continuous integration. An agent benefits from anything that makes a mistake visible.
- **Open small pull requests.** A thousand lines generated in ten minutes are still a thousand lines to review.
- **Keep your hand in.** It is hard to judge code you could no longer write.
- **Pass it on.** Explaining why a solution is a bad one is among the most useful things you can bring to a team.

A concrete way of working is described in [the post on Claude Code](/en/blog/coder-avec-claude-code/).

### If you lead a team

- **Measure what reaches production and stays there**, not the number of lines or pull requests.
- **Plan time for review.** It is now a significant part of the work.
- **Keep hiring juniors**, and give them whole tasks with support, from understanding the need to going live.
- **Set clear rules** on which tools are allowed and what data they can be given. In the Stack Overflow survey, only 24% of respondents say their employer has published a list of approved tools or formal guidance.

## And in five years?

Nobody knows, and overly precise forecasts deserve suspicion. Models are improving quickly, and some of the limits described here will recede.

Two trends nonetheless look solid to me. First, software that costs less to produce makes people want more of it: internal tools, niche services, features that small organisations used to give up on. I give examples in [the post on e-commerce](/en/blog/ia-concurrence-ecommerce/). Second, all that software will have to be understood, maintained and fixed by people able to answer for it.

Nothing guarantees that this demand will offset the productivity gains, or that the jobs created will look like today's. But it points to a broader profession, with less time spent typing and more spent deciding.

## In short

AI does not replace developers; it **shrinks the part of the job that consisted of writing code from a clear request**. What keeps its value lies before and after: framing the right problem, designing, checking, operating, taking responsibility.

For an experienced developer, it is a chance to focus on what matters. For a beginner, the first step is higher, and helping them up it is a shared responsibility: training the next generation is part of the job too.

## Further reading

- [Stack Overflow's 2026 survey: main results](https://itbrief.co.uk/story/stack-overflow-survey-shows-developers-trust-ai-with-caveats) (IT Brief, October 2026)
- [Developer productivity with AI: an update](https://metr.org/blog/2026-02-24-uplift-update/) (METR, February 2026)
- [Balancing AI tensions](https://dora.dev/insights/balancing-ai-tensions/) (DORA, March 2026)
- [The AI Code Review Report 2026](https://leaddev.com/the-ai-code-review-report-2026/) (LeadDev with CodeRabbit)
- [Security of AI-generated code, autumn 2026](https://www.veracode.com/blog/fall-2026-genai-code-security/) (Veracode)
- [Generative AI: the first changes in the labour market are affecting young people](https://www.banque-france.fr/en/publications-and-statistics/publications/generative-ai-first-changes-labour-market-are-affecting-young-people) (Banque de France, October 2026) and [ActuIA's analysis](https://actuia.com/actualite/les-entreprises-les-plus-converties-a-lia-embauchent-jusqua-25-de-jeunes-en-cdi-en-moins), which reports the figure on developers (in French)
- [Young workers and AI in the United States](https://digitaleconomy.stanford.edu/news/canariesaug26/) (Stanford Digital Economy Lab, August 2026)
- [Apec's 2026 forecast for IT professionals](https://www.lemondeinformatique.fr/actualites/lire-les-recrutements-de-cadres-it-repartent-a-la-hausse-en-2026-99899.html) (Le Monde Informatique, April 2026, in French)
- [AI skills in junior job postings](https://www.lemondeinformatique.fr/actualites/lire-1-poste-junior-sur-5-exige-desormais-des-competences-en-ia-100906.html) (Le Monde Informatique, November 2026, in French)
- [AI assistance and coding skills](https://www.anthropic.com/research/AI-assistance-coding-skills) (Anthropic, 2026)
