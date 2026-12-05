# Prompt Log: Nexlevr Internship (Quests 1 and 2)

**Name:** Ahlam Nuru Abdu
**Tools:** Claude (AI assistant), Next.js, Tailwind CSS, Vercel, GitHub

I used an AI assistant to help me build the hero section (Quest 1) and the link-in-bio page (Quest 2). Here is what I asked, what went wrong, and how I fixed it.

| # | What I asked | What went wrong | How I fixed it |
|---|--------------|-----------------|----------------|
| 1 | "I didn't learn Next.js, should I learn it first?" | Nothing wrong. It told me I could learn by building and gave a short learning order. | I reviewed HTML and CSS basics and learned Next.js while building. |
| 2 | "I have VS Code, Git and GitHub but haven't installed Next.js." | I thought Next.js needed a separate install. The AI explained it is created per project and that I needed Node.js. | I checked `node -v`, then created projects with `npx create-next-app`. |
| 3 | "Help me rebuild the Nexlevr hero section." | The AI could not see the site's visual styling, only its text, so its first version was an approximation. It also swapped the background video for a gradient. | I compared my version with nexlevr.app using a screenshot and kept the layout, text and colors close to the original. |
| 4 | "Is that enough?" (after deploying the hero) | The live site's tab still said "Create Next App". The AI checked my live link and noticed my title edit had not been applied. | I edited `metadata` in `app/layout.tsx`, then committed and pushed. |
| 5 | "Get me the WhatsApp channel link." | The AI could not open the long email link, and its search found unrelated channels. It did not guess a link. | I took the real link from my offer email, or used Nexlevr's `wa.me` chat link as a fallback. |
| 6 | (Pasted my Vercel build log) | The deploy failed: `app/layout.tsx` had no `export default`, probably from a bad edit. | I replaced the whole file with a clean layout, ran `npm run build` locally, then pushed. |
| 7 | "Here is my live link, let's finish up." | The AI checked the page and found my GitHub button pointed to my email address instead of my profile. | I changed it to `https://github.com/ahlamnuru` and tested all five buttons. |

## What I learned

- AI can write the first version fast, but I still have to test it. Most of my bugs were found by checking the live site and the build logs.
- Pasting exact errors and links gives much better help than describing a problem.
- AI can't see everything, so I compared its work against the real site myself.