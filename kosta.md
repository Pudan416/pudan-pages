# Konstantin “Kosta” Pudan

Konstantin “Kosta” Pudan builds consumer apps for iPhone and Mac. His iPhone apps include Nowhere, a visual diary, and twelf, an AI digest. He also built NewTone, an experimental voice filter for Mac. As Creative Lead at Yandex, he worked on how people go from browsing prompts to starting a chat with Alice.

[Portfolio](https://pudan.me/) · [CV](https://pudan.me/assets/kosta-pudan-cv.pdf) · [LinkedIn](https://www.linkedin.com/in/kpudan/) · [Email](mailto:pudantheone@gmail.com)

All first-person descriptions are Kosta’s. Project figures are reported by the teams or the author. Links accompany each case.

## Nowhere · A visual diary for iPhone

Independent iPhone app · [Case study](https://pudan.me/work/nowhere/)

An iPhone diary that turns a day into a picture and a piece of music.

**My role** · I built Nowhere independently, from the product idea and interface to the App Store release. AI was my engineering partner.

### Five names for one idea

Step4, SpaceControl, DOOM CTRL, Resistance, Nowhere. The same idea kept surviving each name change. What if going for a walk could buy you a little time in your feed? The name finally stuck when I started thinking about what I wanted to remember at the end of a day. Nowhere splits into two words, “now here.”

### What a day sounds like

Pick the moments you lived. Those taps, together with sleep and steps if you connect Apple Health, add colours to your Canvas. You can touch the artwork and play along with the music. Spend colours to open selected apps for 10, 30 or 60 minutes and the picture changes again.

### Building with AI

I learned to give each part of the interface a consistent name and describe what happens after every tap. That let me work through the logic with an AI coding assistant before settling on how a screen should look.

### Why I built a diary

I built Nowhere to let me earn time on social media. I kept opening it to see the day I’d had. So I changed the onboarding, simplified how you add a moment and rewrote the App Store page around the diary. Later, some survey respondents told me they used it without the screen-time controls.

### Project links and credits

- [Nowhere for iPhone](https://nowhere.pudan.me/)
- [App Store · Nowhere](https://apps.apple.com/us/app/nowhere-habits-screen-time/id6753218397)
- [How I built Nowhere with AI](https://nowhere.pudan.me/blog/how-i-built-nowhere-and-what-i-learned-about-ai/)
- [Journaling without writing](https://nowhere.pudan.me/blog/journaling-without-writing/)
- [What I learned from the first 329 installs](https://nowhere.pudan.me/blog/329-installs-on-appstore-what-i-actually-think-about-that-number/)

### Related work

- [twelf](https://pudan.me/work/twelf/) · Two ways to spend less time scrolling. One saves a moment from your day, the other brings an idea to your Home Screen.
- [I’m the best](https://pudan.me/work/im-the-best/) · Both turn everyday activity into something worth looking back on.
- [Tours to Cultures](https://pudan.me/work/tours-to-cultures/) · How sound can bring back a day or introduce you to a place.

## PromptHub · From the first prompt to Alice AI

AI product · Yandex · [Case study](https://pudan.me/work/prompthub/)

A place to try a first prompt, meet a character or enter a creative challenge.

**My role** · I named PromptHub and led its creative direction. I worked on product positioning, the path into chat, community challenges and AI-assisted editorial tools.

### One screen fewer

You’d already picked a prompt. Why show it to you again? I proposed removing the preview and worked with the engineering lead to open Alice straight from the catalogue. I also proposed replacing the generic button label with a verb that fit each prompt, like “Read” or “Try”.

### From 3% to 22%

Following product and communication changes, the team reported that the share of PromptHub visitors who continued into chat rose from 3% to 22%. The figure covers the combined changes. It does not isolate the effect of any one button or piece of copy.

### A brief worth answering

I wrote creative briefs and judging criteria and coordinated juries. For Museum Night, Make Art Come Alive invited people to animate works from Russian museums with Alice AI. Eight challenges received over 800 entries in 2025. Five more received 825 entries in spring 2026.

### The work behind the catalogue

Before launch I built an AI-assisted workflow to prepare 1,000 editorial prompts and illustrations. I later added tools for moderation, validation, rewriting descriptions and weekly selections. By 2026 the system processed about 200 new user prompts a day. I also shaped the Telegram channel, which reached roughly 25,000 subscribers in its first year.

### Project links and credits

- [Explore PromptHub](https://alice.yandex.ru/prompthub)
- [Browse the challenges](https://alice.yandex.ru/prompthub/compete)
- [PromptHub on Telegram](https://t.me/prompthub_yndx)

### Related work

- [Based on Leo Tolstoy](https://pudan.me/work/based-on-leo-tolstoy/) · A literary quest and a museum challenge give people a place to start with Alice AI.
- [twelf](https://pudan.me/work/twelf/) · Where a topic goes next, from a conversation with Alice to a recurring note on a phone.
- [Workbooks with cheat-prompts](https://pudan.me/work/workbooks-with-cheat-prompts/) · Giving people a first prompt while they have a real task in front of them.
- [Who is the Creator?](https://pudan.me/work/who-is-the-creator/) · Museum Night and the gallery exhibition both invited people to make creative decisions with AI.
- [Sounds Easy](https://pudan.me/work/sounds-easy/) · Designing the opening exchange and giving a conversation a reason to continue.
- [I’m the best](https://pudan.me/work/im-the-best/) · Helping someone begin with a concrete example in an AI editor or chat.

## [NewTone](https://newtone.pudan.me/)

A local voice filter for macOS that makes automatic transcription harder.

## twelf · A personal AI digest for iPhone

Independent iPhone app · [Case study](https://pudan.me/work/twelf/)

An iPhone widget that writes short notes on a topic you pick.

**My role** · I designed and built twelf, including the topic cards, the widget and the choice of how to generate notes.

### A thought that finds its way back

I wanted a small surprise every time I picked up my phone. In twelf you write a request in your own words, like “Send me fresh startup ideas.” The request becomes a card you can keep, alongside a question about your city or a joke for later.

### One request, three places

The card holds the subject. The Home Screen widget shows a single note. For the subjects worth an interruption, a scheduled notification can put a fresh note on the Lock Screen. You decide which topics belong there.

### How soon does it repeat itself?

A note can be accurate and still feel familiar. I gave different models the same topics and read the cards, tracking when an idea came back and how much each card cost. I also tested whether showing the model its earlier notes helped. Those costs shaped how many cards I could include in each subscription tier.

### Where the AI runs

With twelf AI, the service prepares notes and supports up to three scheduled notifications a day. With your own API key you generate notes on demand and keep them in the widget. Requests go directly to the provider you choose, which may charge for usage.

### What stays on the phone

The collection lives on the iPhone. The widget reads a local copy, and a personal API key stays in the iOS Keychain. Generating a new note sends the topic and recent note history to the selected service to help avoid repeats.

### Project links and credits

- [twelf for iPhone](https://twelf.pudan.me/)
- [From topic to widget](https://twelf.pudan.me/#screens)
- [AI options](https://twelf.pudan.me/#ai)
- [Privacy and provider requests](https://twelf.pudan.me/privacy/)
- [Support](https://twelf.pudan.me/support/)

### Related work

- [Nowhere](https://pudan.me/work/nowhere/) · Two ways to spend less time scrolling. One saves a moment from your day, the other brings an idea to your Home Screen.
- [PromptHub](https://pudan.me/work/prompthub/) · Where a topic goes next, from a conversation with Alice to a recurring note on a phone.
- [Workbooks with cheat-prompts](https://pudan.me/work/workbooks-with-cheat-prompts/) · Putting a useful prompt on a surface people already look at.

## BrandCook · Reusable brand guidelines for AI agents

Independent open-source AI tool · [Case study](https://pudan.me/work/brandcook/)

An open-source tool that turns brand guidelines into reusable instructions for AI agents.

**My role** · I designed the workflow, wrote the instructions and built the checks with AI coding tools.

### The problem

I kept explaining the same brand decisions to AI tools. I built BrandCook so an agent could trace a rule back to the guide and flag design choices that still needed judgment.

### Live demo

Switch between IBM Carbon, GitHub Primer and Red Hat Design System. BrandCook checks the background of a primary button against two sample rules from each system. A color can be in the palette and still need review for a particular use.

### One instruction

A designer might like a layout, want a new illustration and have a question about the background. BrandCook 3.1 separates those instructions. It can check a color without changing it.

### What I tested

I ran four SVG revisions against selected rules from Dropbox, IBM and Red Hat. Version 3.1 caught six extra edits to the background or position of the text that version 3.0 sent on for review. Both versions caught changes to the wording. These controlled tests measure the scope of edits. They do not rate artistic quality.

### Availability

BrandCook 3.1 is open source. The examples are independent experiments. None of the companies commissioned or endorsed the work.

### Project links and credits

- [BrandCook on GitHub](https://github.com/Pudan416/BrandCook)

### Related work

- [PromptHub](https://pudan.me/work/prompthub/) · Helping people use AI tools on a real brief.

## Based on Leo Tolstoy · Leo Tolstoy across Yandex services

Creative direction · Yandex · [Case study](https://pudan.me/work/based-on-leo-tolstoy/)

A two-year collaboration that lets people step into a Tolstoy novel with Alice AI and explore the writer’s Moscow home in Yandex Maps.

**My role** · I led the creative collaboration. I came up with the concepts and mechanics for individual projects, guided the visual direction through launch and helped set the ground rules for working with the Foundation.

### An address with two meanings

Across the street from Tolstoy’s Moscow estate, an old Yandex billboard read “Мы работаем на Льва Толстого.” In Russian that can mean “We work on Leo Tolstoy Street” or “We work for Leo Tolstoy.” Years later, we took the second reading literally. Yandex teamed up with the International Leo Tolstoy Heritage Foundation and the Leo Tolstoy State Museum-Reserve for two years.

### A dance with Prince Andrei

Could you waltz with Andrei Bolkonsky? In a literary quest with Alice AI, you make the choices yourself, even if you’ve never opened War and Peace. For someone looking for the right words to send a friend, Alice can also find a Tolstoy quote that fits the occasion.

### A voice and a bicycle

The team used 120 minutes of surviving recordings to recreate Tolstoy’s voice. You can hear it answer questions through Alice AI on Yandex Station. In Yandex Maps, you can explore a 3D model of his estate in Khamovniki. Look closely and you’ll find his bicycle.

### Inside the archive

Yandex Cloud and the museum catalogued photographs from Tolstoy’s archive. Readers can now browse them on the Slovo Tolstogo portal. The next part of the collaboration will help researchers search his handwritten manuscripts.

### Project links and credits

- [Explore the collaboration](https://ya.ru/tolstoy/eng)
- [Khamovniki on Yandex Maps](https://yandex.by/maps/-/CTdzrENf)
- [Tolstoy on Yandex Books](https://books.yandex.ru/bookshelves/gnXtnlhT)

### Related work

- [Who is the Creator?](https://pudan.me/work/who-is-the-creator/) · Two museum collaborations that invite visitors to make a choice, inside a novel or in a gallery.
- [PromptHub](https://pudan.me/work/prompthub/) · A literary quest and a museum challenge give people a place to start with Alice AI.

## Who is the Creator? · Humans and Neural Networks at the Tretyakov Gallery

Exhibition · Yandex × Tretyakov Gallery · [Case study](https://pudan.me/work/who-is-the-creator/)

Nine questions about AI for visitors to the Tretyakov Gallery.

**My role** · I co-authored the project, developed the exhibition name and concept, and led the creative work across the open call, gallery, film and online experience.

### One question, ten artworks

For Humans and Neural Networks: Who is the Creator?, Yandex and the Tretyakov Gallery brought eleven artists together for a two-week laboratory. Their ten works went on show in Moscow in April and May 2025.

### Letting visitors disagree

I wrote the manifesto and nine dilemmas about the roles people and machines might play in everyday life. I wanted visitors to have room to take a position. In one installation, data.relic, their answers physically changed a block of stone.

### Two different audiences

Around 35,000 visitors came to the exhibition. The digital experience recorded 1.53 million entries, with more than 409,000 people completing it. The gallery and online figures measure different activities.

### Project links and credits

- [Explore the exhibition](https://ya.ru/project/humanai)
- [7.47 Studio · Project and credits](https://747.studio/eng/nero-human)

### Related work

- [Based on Leo Tolstoy](https://pudan.me/work/based-on-leo-tolstoy/) · Two museum collaborations that invite visitors to make a choice, inside a novel or in a gallery.
- [PromptHub](https://pudan.me/work/prompthub/) · Museum Night and the gallery exhibition both invited people to make creative decisions with AI.
- [data.relic](https://pudan.me/work/data-relic/) · The physical installation inside the Tretyakov Gallery exhibition.
- [City by Shedevrum](https://pudan.me/work/city-by-shedevrum/) · Two public encounters with generative AI, on a gallery wall and in a city street.

## Sounds Easy · Speech practice with Alice

Voice product · Yandex · [Case study](https://pudan.me/work/sounds-easy/)

Songs and games for kids practising eight tricky sounds with Alice.

**My role** · I designed and ran a three-day product workshop, carried the creative concept into development and wrote scripts for four original characters. The studio credits me as one of the copywriters.

### Give Alice a reason to listen

Children were already talking to Alice. We explored what a voice assistant could do with the way a child said a word. We worked with speech therapists on songs, games and stories for practising eight difficult sounds.

### Four ways to try again

A traveller named Neima encourages children to explore the “Z” sound. Bravobis performs for an audience. Knizhulya loves books. Bezoshibka cares about getting words right. Their personalities gave me four ways to respond to a mistake and invite another attempt.

### Writing for the ear

Musicians voiced the new characters, who joined the Fixies in the experience. Across the entire product, the team wrote and recorded more than 2,500 lines.

### Project links and credits

- [7.47 Studio · Project and credits](https://747.studio/eng/simple-say)

### Related work

- [PromptHub](https://pudan.me/work/prompthub/) · Designing the opening exchange and giving a conversation a reason to continue.
- [Tours to Cultures](https://pudan.me/work/tours-to-cultures/) · Working with musicians to make a product people can hear.
- [Alice does not sell](https://pudan.me/work/alice-does-not-sell/) · Two roles for Alice, helping a child practise sounds and helping a shopper compare offers.

## City by Shedevrum · Generative AI on the streets of Moscow

Campaign · Yandex · [Case study](https://pudan.me/work/city-by-shedevrum/)

One hundred ways to picture Moscow on twenty city screens.

**My role** · I developed the creative concept, organised idea generation, made images with Shedevrum and prepared the festival case. The studio credits me as a copywriter.

### A city as a product demo

For Shedevrum’s first major Moscow campaign, the team picked places that people walking past the screens could recognise. The street outside became the reference image.

### What had to stay the same

Across 100 interpretations, each landmark needed to keep enough of its shape or character to be recognisable. That constraint made the range of the image generator visible.

### Twenty screens

The work appeared on twenty large city screens. The campaign review reported a four-percentage-point increase in awareness of the service.

### Project links and credits

- [7.47 Studio · Campaign and credits](https://747.studio/eng/shedevrum)

### Related work

- [Who is the Creator?](https://pudan.me/work/who-is-the-creator/) · Two public encounters with generative AI, on a gallery wall and in a city street.
- [Workbooks with cheat-prompts](https://pudan.me/work/workbooks-with-cheat-prompts/) · Moscow landmarks became part of both campaigns, as generated images and as giant workbooks.
- [Alice does not sell](https://pudan.me/work/alice-does-not-sell/) · Using a familiar setting to explain what a product does.

## data.relic · An interactive sculpture with SPLACES

Installation · SPLACES · [Case study](https://pudan.me/work/data-relic/)

A sculpture that changed every time a visitor voted.

**My role** · I co-developed the concept and interaction with SPLACES. The art and science studio created the physical work with contributions from visitors in the gallery and online.

### A vote you can touch

At the Tretyakov Gallery exhibition, we asked visitors who they would trust in different parts of life, a person or a neural network. We wanted a visitor’s choice to remain visible after they left.

### Two sides of one stone

Answers controlled sandblasting machines in real time. Choices for humans shaped the left side of the travertine. Choices for neural networks shaped the right. The difference became part of the object.

### Four million answers

The installation record counts more than four million answers in a month. Across the questions, 67% favoured humans and 33% favoured neural networks. Each person could answer multiple questions.

### Project links and credits

- [Explore data.relic](https://ya.ru/project/humanai/installation)

### Related work

- [Who is the Creator?](https://pudan.me/work/who-is-the-creator/) · The physical installation inside the Tretyakov Gallery exhibition.
- [Self-Isolation Index](https://pudan.me/work/self-isolation-index/) · Two ways to make collective behaviour visible, in stone and in a city indicator.

## Workbooks with cheat-prompts · Introducing YandexGPT in school workbooks

Education · YandexGPT · [Case study](https://pudan.me/work/workbooks-with-cheat-prompts/)

Thirty-six YandexGPT prompts printed in school workbooks.

**My role** · I pitched and named the project, wrote the study prompts and film script, and worked with the Crowd team to test the prompts. The studio credits me as a copywriter.

### Start with the assignment

We printed 36 practical prompts for YandexGPT inside school workbooks. A student could try one while working on an assignment, at the exact moment a question occurred to them.

### Three weeks until school

We went from concept to launch in three weeks for 1 September 2023. The books went into Yandex stores, and a website made the prompts available online. In the CG film I imagined the book-shaped buildings on Moscow’s Arbat as giant versions of our workbooks.

### The response

Coverage reached 3.5 million people. Of the comments analysed for the project review, 78% were positive. That measure describes the reception of the campaign.

### Project links and credits

- [7.47 Studio · Project and credits](https://747.studio/eng/cheat-prompts)

### Related work

- [twelf](https://pudan.me/work/twelf/) · Putting a useful prompt on a surface people already look at.
- [PromptHub](https://pudan.me/work/prompthub/) · Giving people a first prompt while they have a real task in front of them.
- [City by Shedevrum](https://pudan.me/work/city-by-shedevrum/) · Moscow landmarks became part of both campaigns, as generated images and as giant workbooks.

## Tours to Cultures · Travel guides you can listen to

Travel · Yandex · [Case study](https://pudan.me/work/tours-to-cultures/)

Travel guides built around the ways people unwind.

**My role** · I developed the concept and name, shaped the music direction and led editorial work across 15 destination pages. The studio credits me as a copywriter.

### Choosing a destination by ear

In 2022 I proposed a question for Yandex Travel. What helps people in a particular place slow down? We worked with local experts to explore traditions from 15 peoples of Russia.

### From archive to itinerary

I searched archives for lullabies and selected performers. We brought their voices together with regional instruments and environmental sounds. Interviews with local experts shaped guides to customs, food and places to visit.

### Listeners and travellers

The project recorded 1.23 million visits, 75,000 listeners and 506,000 plays. Bookings for the featured regions increased by 33% during the campaign period. The figures do not establish how much of that change the campaign caused.

### Project links and credits

- [7.47 Studio · Project and credits](https://747.studio/eng/cultural-tours)

### Related work

- [Nowhere](https://pudan.me/work/nowhere/) · How sound can bring back a day or introduce you to a place.
- [Sounds Easy](https://pudan.me/work/sounds-easy/) · Working with musicians to make a product people can hear.

## I’m the best · Small victories in Yandex Browser

Product experience · Yandex Browser · [Case study](https://pudan.me/work/im-the-best/)

A browser that gives you credit for the little things.

**My role** · I developed the concept, user flow and bilingual achievement copy, wrote scripts and worked across the browser, film and outdoor campaign. The studio credits me as a copywriter.

### What counts as an achievement?

Learning a recipe or adopting a cat can disappear from a year in review. We explored how the browser could give ordinary things a little recognition. We built sixteen achievements based on browsing interests and an AI editor that described everyday activities as small victories.

### A moment of recognition

I wrote the achievements in Russian and English. For the film, we worked with a psychologist and ten participants to see when people recognised something worth celebrating in their own stories.

### Two sets of results

The achievements experience recorded 22.2 million visits and 323,000 actions that the project review classified as useful. The separate “I’m the best” campaign recorded 38.2 million visits and one million requests to the Neural Editor.

### Project links and credits

- [7.47 Studio · Project and credits](https://747.studio/eng/i-am-the-best)

### Related work

- [Nowhere](https://pudan.me/work/nowhere/) · Both turn everyday activity into something worth looking back on.
- [PromptHub](https://pudan.me/work/prompthub/) · Helping someone begin with a concrete example in an AI editor or chat.

## Alice does not sell · Yandex Search and shopping with Alice

Campaign · Yandex · [Case study](https://pudan.me/work/alice-does-not-sell/)

A retail campaign for a shopping assistant with nothing to sell.

**My role** · I developed the concept and wrote campaign copy. The studio lists the project as Search Doesn’t Sell and credits me as a copywriter.

### A shopping ad with an empty shelf

An assistant could compare offers from different shops without pushing its own inventory. I wanted the campaign to make that distinction clear in the few seconds people usually give a retail ad.

### Turning familiar words into scenery

We treated clearance signs, price promises and Black Friday lines as directions for building a physical set. Each short film used a different visual joke to bring people back to the same product behaviour, comparing offers across shops.

### The public record

The studio published the campaign under Yandex Search and lists recognition from ADCR and Red Apple. The project received bronze in Retail & Consumer Services at Red Apple in 2022.

### Project links and credits

- [7.47 Studio · Campaign and credits](https://747.studio/eng/search-doesnot-sell)

### Related work

- [City by Shedevrum](https://pudan.me/work/city-by-shedevrum/) · Using a familiar setting to explain what a product does.
- [Sounds Easy](https://pudan.me/work/sounds-easy/) · Two roles for Alice, helping a child practise sounds and helping a shopper compare offers.
- [Self-Isolation Index](https://pudan.me/work/self-isolation-index/) · Making the purpose of a Yandex service clear in a few words.

## Self-Isolation Index · A public measure of city activity

Public data · Yandex · [Case study](https://pudan.me/work/self-isolation-index/)

A way to see how busy a city was during lockdown.

**My role** · I was a copywriter on the 7.47 Studio team that presented the project. Yandex’s product, data and engineering teams built the index.

### Reading a city at a glance

In 2020 Yandex turned the level of activity in a city into a public indicator. During lockdown, people could see how much their own city was staying home without interpreting a large dataset.

### Explaining the index

The product had to communicate a citywide pattern in a form people could read and share. The studio documented how the indicator worked and presented the project to festival audiences.

### Project recognition

The project earned two Cannes Lions shortlists in 2021, for Data-enhanced Creativity and Use of Real-time Data. It also received recognition in three One Show categories. Those honours belong to the project team.

### Project links and credits

- [7.47 Studio · Project and credits](https://747.studio/eng/self-isolation)

### Related work

- [data.relic](https://pudan.me/work/data-relic/) · Two ways to make collective behaviour visible, in stone and in a city indicator.
- [Alice does not sell](https://pudan.me/work/alice-does-not-sell/) · Making the purpose of a Yandex service clear in a few words.
