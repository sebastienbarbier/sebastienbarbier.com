---
title: Building my résumé
date: 2026-12-15
author: Sébastien Barbier
draft: true
cover: assets/images/posts/resume-studio-1200.webp
coverTextColor: white
coverSrcset: assets/images/posts/resume-studio-800.webp 800w, assets/images/posts/resume-studio-1200.webp 1200w
coverAlt: Grainy black-and-white render of a résumé on a wooden desk beside a Pro Display XDR and a Shure microphone on a RØDE arm
---

I keep my résumé in a git repository. Not the PDF in a cloud folder, but the source: a LaTeX file, a Makefile, a few scripts, and a file called AGENTS.md. The last one is the largest. It is the brief I give an AI coding agent when I ask it to prepare an application. You can read the [repository on GitHub](https://github.com/sebastienbarbier/resume).

That sounds heavier than it is. The goal is simple: one reliable source about my career, and a repeatable way to turn it into a CV for a specific job without rewriting the whole thing by hand.

## The résumé is a build artifact

Everything starts from resume.tex. Running make produces the Swiss CV in PDF; make public produces a web-safe version from the same source. The public file keeps the content but strips the details I do not want on a website: phone number, postcode, date of birth, nationality, and work permit. The full version keeps them, because Swiss recruiters expect to see nationality and a work permit. Same source, different output.

The repository also holds a cover-letter template, an ATS and HR report template, and a build target for each. LaTeX handles the layout, and Docker is there for when I do not have pdfLaTeX installed. Nothing is written in a word processor.

<figure>
  <img src="assets/images/posts/resume-public-spread-1800.webp" srcset="assets/images/posts/resume-public-spread-900.webp 900w, assets/images/posts/resume-public-spread-1800.webp 1800w" sizes="(max-width: 599px) calc(100vw - max(40px, 10vw)), (max-width: 58rem) calc(100vw - 72px), 856px" width="1800" height="1244" loading="lazy" alt="Both pages of Sébastien Barbier’s public résumé, side by side">
  <figcaption>Both pages of the <a href="https://github.com/sebastienbarbier/resume/blob/main/resume-public.pdf">public résumé</a>, built from the LaTeX source.</figcaption>
</figure>

## The brief lives in AGENTS.md

AGENTS.md opens with a table of candidate facts: name, location, nationality, work permit, languages, education. Those values are the source of truth. The instruction above them is blunt: use them exactly, never invent dates, numbers, employers, titles, or technologies, and ask me when a fact is missing. That sounds obvious. It is also the main reason the setup works.

The rest of the file is less about the agent and more about the job market. The CV is Swiss, so it follows Swiss conventions: A4, two pages, reverse chronological dates, no unexplained gaps, language levels, local place names. It says not to write “Present” as an end date because ATS parsers handle a real month better. It says soft skills should be short and backed by something I actually did. It says not to call Shellui a job, or call myself a founder. Each line replaces a judgment I would otherwise have to remember every time.

Those rules also make the agent easier to trust. It is not invited to be creative about my experience. If it needs an AI example that is not in the source, it has to ask one specific question rather than fill the gap itself.

## Tailoring is a loop, not a prompt

For each job, the work happens in a git-ignored folder named with the date and the company. It holds a copy of the résumé, the cover-letter and report templates, and the job ad saved as a PDF so it still exists after the posting disappears.

The workflow starts with keywords, before the CV is edited. The agent extracts roughly 25 to 40 terms from the ad: tools, domain, seniority, ways of working, language requirements. Then it goes through the actual CV text and marks each term as MATCH, PARTIAL MATCH, or MISSING. The report colours every row and records the score for each round.

A low first score is treated as a draft. The agent edits the title, summary, bullets, skills, and wording when a fact is already true, rebuilds the PDF, reruns the checks, and scores it again. Up to three rounds. The rules are explicit that handing over a one-pass CV with a list of gaps is unfinished work. They are also explicit that a keyword stays MISSING when it cannot be supported by the source. A better match is not worth a lie in an interview.

The final report includes an ATS verdict, an HR verdict, a line manager view of what gets skimmed first and what will cause concern, and a list of gaps to address in the interview. It is more honest than some of my own first drafts.

## The cover letter has a shape

The cover letter follows AIDA: Attention, Interest, Desire, Action. On top of that is an hourglass. Open wide with the problem the role exists to solve, narrow into one or two things I actually did, then widen again to how that connects to the team’s goal. The opening has to contain a concrete detail from the ad, not a sentence that could be sent to another company after swapping the name. One page, sober tone, and no em or en dashes in the prose. The facts come from the same repository.

## The boring checks are the useful part

Two scripts keep the output from embarrassing me.

The first checks page fill. Every page of the two-page CV has to end within 15 points of the bottom margin, about one line. A larger blank band at the end of a page fails the build. The rule says to fix it with content, not with spacing: move a whole role to the next page, tighten or rewrite true bullets, but never stretch the layout. Watching an agent pad a page with invisible vertical space would be funny if it were not so tempting.

The second checks privacy. A pre-commit hook and GitHub Actions run the same script. It scans tracked text and PDFs for phone numbers and street addresses, and it fails if anything in the references or applications folders is tracked. Those folders hold work certificates, contracts, old job ads, and final PDFs. They are local notes for the agent, not repository content. The public repository can show the system without showing the private evidence behind it.

## What the agent cannot decide

The repository does not remove me from the process. It removes the repetitive part: copying files, hunting for the right keyword, keeping dates consistent across two documents, checking page fill, noticing a phone number inside a PDF. The judgment stays with a person. Which gap is worth addressing, whether a role deserves more weight, whether a sentence sounds like me: those are decisions, not formatting.

That is the part I have found most interesting. A useful AI workflow is not a prompt that asks for a better résumé. It is a set of written constraints, a source of truth, and checks the result has to pass. The model can move faster inside those walls. Without them, it mostly writes confident fiction.

The whole brief is public in [AGENTS.md](https://github.com/sebastienbarbier/resume/blob/main/AGENTS.md), alongside the LaTeX source. The repository is MIT licensed. Take the checks if they are useful. Keep the facts honest.
