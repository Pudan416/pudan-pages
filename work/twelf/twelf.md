# twelf · A personal AI digest for iPhone

[Konstantin “Kosta” Pudan](https://pudan.me/) · Independent iPhone app · [Case study](https://pudan.me/work/twelf/)

An iPhone widget that writes short notes on a topic you pick.

**My role** · I designed and built twelf, including the topic cards, the widget and the choice of how to generate notes.

## A thought that finds its way back

I wanted a small surprise every time I picked up my phone. In twelf you write a request in your own words, like “Send me fresh startup ideas.” The request becomes a card you can keep, alongside a question about your city or a joke for later.

## One request, three places

The card holds the subject. The Home Screen widget shows a single note. For the subjects worth an interruption, a scheduled notification can put a fresh note on the Lock Screen. You decide which topics belong there.

## How soon does it repeat itself?

A note can be accurate and still feel familiar. I gave different models the same topics and read the cards, tracking when an idea came back and how much each card cost. I also tested whether showing the model its earlier notes helped. Those costs shaped how many cards I could include in each subscription tier.

## Where the AI runs

With twelf AI, the service prepares notes and supports up to three scheduled notifications a day. With your own API key you generate notes on demand and keep them in the widget. Requests go directly to the provider you choose, which may charge for usage.

## What stays on the phone

The collection lives on the iPhone. The widget reads a local copy, and a personal API key stays in the iOS Keychain. Generating a new note sends the topic and recent note history to the selected service to help avoid repeats.

## Project links and credits

- [twelf for iPhone](https://twelf.pudan.me/)
- [From topic to widget](https://twelf.pudan.me/#screens)
- [AI options](https://twelf.pudan.me/#ai)
- [Privacy and provider requests](https://twelf.pudan.me/privacy/)
- [Support](https://twelf.pudan.me/support/)

## Related work

- [Nowhere](https://pudan.me/work/nowhere/) · Two ways to spend less time scrolling. One saves a moment from your day, the other brings an idea to your Home Screen.
- [PromptHub](https://pudan.me/work/prompthub/) · Where a topic goes next, from a conversation with Alice to a recurring note on a phone.
- [Workbooks with cheat-prompts](https://pudan.me/work/workbooks-with-cheat-prompts/) · Putting a useful prompt on a surface people already look at.
