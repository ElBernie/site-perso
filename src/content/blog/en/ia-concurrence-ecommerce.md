---
title: 'E-commerce: AI is reshuffling the competition'
description: 'Shopping assistants, agents, delegated payment: how AI is shifting competition between small merchants, big retailers and marketplaces, with late 2026 figures, and what an online merchant can do right now.'
date: 2026-12-22
---

For twenty years, competition in e-commerce played out in roughly the same places: the first page of Google, ad auctions, marketplaces. The rules were hard on smaller players, but they were known.

AI assistants add a new one. Someone describes what they need in a sentence, and the assistant compares and keeps only a few products. There is no "second page" any more: you are in the answer, or you are not.

It is often said that this shift will put small and large players on an equal footing. The data available in late 2026 tells a more nuanced story: **AI is reshuffling the cards, but it does not favour small merchants on its own**.

## Where do things really stand?

In France, **31% of online shoppers** already use generative AI for their purchases, according to a Fevad/Odoxa survey published in September 2026. They mostly use it before buying, to gather information and compare. With AI Overviews and AI Mode arriving in Google Search in France in July 2026, these answers now sit inside a tool everyone already uses.

In the United States, growth is spectacular. For Cyber Monday 2026, Adobe measured **91% more traffic** from AI tools to retail sites than a year earlier. Those visits converted 72% better than the others.

Two caveats before drawing conclusions:

- **Volume is still modest.** Adobe does not disclose what share of total traffic these visits represent. An academic study published in *Marketing Science*, covering 973 sites between August 2024 and July 2025, put it below 0.2%.
- **Measurements disagree.** In that same study, ChatGPT converted better than paid social, but worse than search, email or affiliation. The data is older and the method is different.

In other words, the channel is still small, it is growing fast, and its rules are being written now.

## The shop window is no longer enough

An online store first tries to attract a visitor, then to convince them: photos, layout, reassurance, current offers. An assistant is largely indifferent to all that. It reads attributes, prices, delivery times, reviews and return conditions.

The forward-looking study by KPMG and Fevad, the French e-commerce federation, sums it up well: the merchant site is not disappearing, but it is losing its monopoly on discovery, comparison and part of conversion.

Competition is therefore moving towards a less visible question: **is the information about your products complete, accurate and readable enough for a machine to recommend them without getting it wrong?** A well-kept catalogue, long seen as a back-office chore, becomes a commercial advantage.

## Do small merchants benefit?

On paper, yes. An assistant can read a craftsperson's product page as easily as a major retailer's. It understands very specific requests, the kind a specialist answers better than a generalist.

In practice, the advantage still goes to big brands. A study run in the summer of 2026 in the United States and Montreal submitted 20,000 shopping prompts to ChatGPT and Google's tools:

- between one large and one small merchant, without web access, the models picked **the large one 90 to 94% of the time**;
- with web search enabled, a large retailer came first in 46 to 58% of answers;
- small merchants got around a third of top recommendations for broad requests, but only one in ten when a specific product was named.

The study was commissioned by Lightspeed, a software vendor for retailers, and should be read with that in mind. The mechanism is still plausible. A model saw the big brands thousands of times during training, and the small ones almost never. **Brand awareness is baked into the model.**

Yet the same work holds the best news for independents. When the person adds the word "independent" to their request, the share of small merchants rises from about a third to nearly four fifths. And web access clearly narrows the gap. What is published today, and easy to find, really does count.

## A referee who changes their mind

Search ranking had its mysteries, but a position once earned often held for months. With agents, the ground is less stable.

Researchers built a mock store to observe how AI agents choose products in it (*What Is Your AI Agent Buying?*, 2025). They found that:

- **choices concentrate** on a few products, and change from one model to another, or even from one version to the next;
- **position on the page still matters**, but each model has its own preferences;
- **a "sponsored" tag slightly penalises** a product, while a label awarded by the platform helps it;
- **rewriting a description** to better match the request gains market share with most of the models tested, sometimes close to 15 points.

This is a simulation, not real sales. It does show that a model update, decided far away from you and without notice, can be enough to move sales. Building your business on a single assistant would be as risky as depending on a single marketplace.

## Who keeps the customer relationship?

This is the most strategic part. If the purchase is completed inside the assistant, the merchant risks becoming a mere warehouse: they ship, but no longer know their customers.

2026 showed that nothing is settled:

- **OpenAI stepped back.** Launched in September 2025, buying inside ChatGPT was scaled back in March 2026. The company acknowledges that the first version lacked flexibility, and lets merchants use their own checkout. Walmart said that purchases completed inside ChatGPT converted at a third of the rate of visits sent to its site.
- **Google is moving in stages.** Its open protocol, the Universal Commerce Protocol, allows payment from Google's own interfaces, with the merchant remaining the seller of record. In late 2026, its documentation lists the United States, Canada and Australia, not France.
- **Amazon is defending its territory.** The company sued Perplexity, whose Comet assistant was shopping on Amazon at its users' request. In August 2026, a US federal appeals court lifted the ban Amazon had obtained. It found it likely that the user, not the maker of the agent, is the one accessing the site. The case continues on other points.

For a merchant in France, this leaves a little time. Product discovery already goes through AI, but payment still happens, for the most part, on your own site.

## What AI really levels

There is one area where the gap is clearly narrowing: the ability to produce. Translating a catalogue, enriching product pages, handling routine customer service questions, building an internal tool: this work used to take a team or an agency budget. A small business can now take it on.

But that advantage is handed to everyone at the same time, competitors included. **When anyone can generate decent product pages, a decent product page no longer sets anyone apart.** Value moves to what AI cannot make up: an original product, real expertise, photos and measurements you took yourself, genuine reviews, after-sales support that answers.

## Where to start

None of what follows requires a big project. Order matters more than ambition.

### 1. Complete your product data

Dimensions, materials, compatibility, uses, delivery times, returns: every missing piece of information is a reason to be ruled out. Also check that price and stock are the same on the page, in the structured data and in your feeds.

### 2. Make it machine-readable

Essential content should be in the HTML sent by the server, along with [schema.org](https://schema.org/Product) markup:

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Oak desk lamp",
  "description": "Adjustable lamp, 45 cm arm, E27 bulb included.",
  "sku": "LAMP-OAK-45",
  "gtin13": "1234567890128",
  "material": "Solid oak",
  "offers": {
    "@type": "Offer",
    "price": "129.00",
    "priceCurrency": "EUR",
    "availability": "https://schema.org/InStock"
  }
}
```

I covered these basics in two posts, on [technical SEO](/en/blog/seo-technique-site-statique/) and on [GEO](/en/blog/geo-lisible-par-les-ia/).

### 3. Decide which bots to let in

Badly tuned bot protection can make you invisible without anyone noticing. Review your `robots.txt` and your firewall, and separate the bots that answer a search from those that collect training data. This is a commercial choice, not just a technical one.

### 4. State clearly what sets you apart

If you are independent, specialised or a manufacturer, say so in black and white, with verifiable facts. An assistant cannot guess what your site merely implies.

### 5. Measure, then nurture the direct link

Regularly ask the main assistants the questions your customers ask, and note who gets cited. Track the visits they send. In parallel, look after what depends on no intermediary: the email list, loyalty, word of mouth. A customer who asks for you by name bypasses the assistant's judgement.

## In short

AI is reshuffling the cards, but it does not deal everyone the same hand. Big brands start with their reputation, platforms are fighting over the role of intermediary, and small merchants have a real opening, provided they are **readable, precise and distinctive**.

The good news is that this work will not be wasted if the forecasts turn out to be wrong. Accurate data, a fast site and a clear identity also serve traditional search engines and, above all, customers.

## Further reading

- [AI agents are reshuffling how value is shared](https://www.fevad.com/e-commerce-les-agents-ia-rebattent-les-cartes-du-partage-de-la-valeur/) (Fevad and KPMG, September 2026, in French)
- [AI Overviews and AI Mode in Search in France](https://blog.google/intl/fr-fr/nouveautes-produits/explorez-obtenez-des-r%C3%A9ponses/recherche-ia-apercus-mode/) (Google, July 2026, in French)
- [Cyber Monday 2026 results from Adobe](https://www.retailtouchpoints.com/news/cyber-monday-2026-sales-hit-record-15-6-billion-adobe-analytics/622326/) (Retail TouchPoints)
- [Where ChatGPT already works in online shopping](https://www.frankfurt-school.de/en/news/2026/06/chatgpt-in-online-ohopping) (Frankfurt School, June 2026)
- [ChatGPT and Google AI favor large retailers](https://searchengineland.com/chatgpt-google-ai-favor-large-retailers-shopping-answers-492590) (Search Engine Land) and [the Lightspeed study](https://www.lightspeedhq.com/news/ai-favors-big-retailers-over-local-stores-9-out-of-10-times-new-study-finds/)
- [What Is Your AI Agent Buying?](https://arxiv.org/abs/2508.02630) (arXiv, 2025)
- [Powering product discovery in ChatGPT](https://openai.com/index/powering-product-discovery-in-chatgpt/) (OpenAI, March 2026) and [CMSWire's analysis](https://www.cmswire.com/digital-marketing/after-openais-instant-checkout-demise-where-do-chatgpt-shoppers-actually-finish-buying/), which reports the Walmart figure
- [Countries covered by UCP checkout](https://support.google.com/merchants/answer/16837055) (Google Merchant Center)
- [Amazon v. Perplexity: the appeal ruling](https://thenextweb.com/news/amazon-loses-perplexity-comet-ai-shopping-ruling) (The Next Web, August 2026)
