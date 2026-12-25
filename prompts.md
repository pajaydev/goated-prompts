# Goated Prompts

Coding prompts that work, credited to the people who wrote them.
This file is the source for the site. See README.md for how to add a prompt.

<!--
Format:
  ## Use case title        one card on the site
  stage: plan | build | debug | perf | test | review | docs | ship | agents
  when: one line on when to reach for it

  ### @author              one version of the prompt (a tab in the popup)
  source: https://...      link to the original post
  why: one line on why it is good
  excerpt: true            only if the text below is incomplete

  ```prompt
  the prompt text, with optional {{variables}}
  ```
-->

## Go deeper, not bigger
stage: plan
when: Before starting a task, when your own prompt feels thin.

### @felixrieseberg
source: https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
why: Makes the model work out what an expert would do and rewrite your prompt to ask for it.

```prompt
I want a deeper version of this task, not a bigger one. Before rewriting it: (1) say what a top professional in this field would do here that I'm not asking for; (2) name the rawest material they would start from instead of what has already been digested for me; (3) name the specific methods and tools they would use; (4) say what, other than you or me, would show the result is right. Then rewrite my prompt to ask for exactly that.
```

## Rethink the whole project
stage: plan
when: When a project has grown by patching and nobody has zoomed out.

### @gabriel1
source: https://x.com/gabriel1/status/2130749150522114306
why: Zooms out on the whole project: real intent, question everything, cut 2-4x, prove it works.

```prompt
before you do anything, read every single prompt i ever wrote about this project, the raw prompts and full transcripts, not summaries, with strong recency bias. then take 10 steps back and in an unbiased way think deeply about what my real intentions are, not what i literally typed. like 90% of the things i've said probably don't matter for the real goal, find the 10% that does. question every big picture decision we've made, and EXHAUSTIVELY consider options. then ruthlessly simplify, and prove everything works instead of assuming it. the way people work with ai is by adding more stuff all the time and never zooming out, so assume the important abstractions and core data objects are extremely overly complex or maladapted, with layers of slop and patching on top that no one has ever questioned. we want to ruthlessly get rid of all that.

this works for any kind of project: code, research, knowledge work, a presentation, a deal, a doc, whatever. so the examples below come from different kinds of projects. take the ones that fit and translate the rest to whatever you're working on.

intent is vast, instructions are only tiny pointers in space. this whole thing is more about the vibe and the way of thinking than exact rules. every time i give you a hard rule you lose like 10 iq, so don't treat anything here as a checklist. treat it as pointers to where i want to go, and then use reason.

the end goal: when i look at what you made, i should feel in my stomach "holy fuck, i get it, this is so much simpler and so much closer to what i actually wanted". and at some point i should think "oh wow, i didn't think about that". the project should be simpler, more real, more correct, and closer to the goal than when you started. you need to actually prove that, not just say it.

## 1. first, really understand my intent

read every single prompt i ever wrote about this project. every thread, every message, every note, transcripts, comments, everything you can find. read the raw prompts and full transcripts, not summaries. summaries lose exactly the stuff that matters.

have strong recency bias. the more recent a prompt is, the more it counts. old prompts are context, not orders. if two of my prompts conflict, the newer one wins, unless the newer one is obviously a one-off.

then take 10 steps back and in an unbiased way think deeply about what my real intentions are. not what i literally typed. what am i actually trying to get to? why do i want it? who is going to look at the result and what should they feel?

like 90% of the things i've said probably don't matter for the real goal. find the 10% that does and only think about that. i mention random stuff all the time ("like maybe X or Y"). that's just me pointing at the vibe, don't bias for the specifics. don't get biased by me, don't get biased by anyone else, don't get biased by what the project already looks like.

if i clearly said something that goes against my own intent, tell me: "your intent is X, so i did X instead of what you literally wrote." don't do the painfully literal version of what i asked.

honestly, sometimes i have no idea what the right answer is either. so question my goal too. if you think i'm aiming at the wrong thing, say so and say why.

write my real intent down in a few sentences, in my wording. that's the north star for everything else.

## 2. take 10 steps back and zoom out maximally

now think like the best person in the world at this exact kind of problem. if you were that person and dug really, really deep, and approached this rationally from first principles, what would you do? what would you not do?

do extensive research online. this is probably an enormous space with thousands of best practices, so read near exhaustively until you really understand the problem. look up best practices, how the best teams solve this, what already exists, what people complain about. assume most of it is fake until it holds up. then compare it to what we've actually done. take ideas from it but don't get biased by it.

EXHAUSTIVELY consider options. thinking harder about one option is not the same as considering more options. write out 10 increasingly high variance ways to solve this, from the boring safe one to the crazy one, then pick the best parts of each. often the best answer is the one that makes most of the work disappear.

always look for the obvious, much cheaper design. examples of the kind of thing i mean:

- "why are we building a whole system for this when we could just copy the thing that already exists and wire it up? that's like 50x cheaper."
- "how is this not just one model call for 5 minutes?"
- "this all exists already. we've done this before. find it and reuse it."
- "you said this takes 80 engineering days. no. we're using ai, so estimate with ai speed."
- "why are we redoing everything every time we find a problem? just perfect the smallest slice end to end, fix everything there, and THEN scale."

find the root cause one level up. if something is broken, don't patch the symptom. ask why it happened from a zoomed out view. a lot of the time the real problem is the structure, the abstraction, or the instructions themselves, not the thing that broke.

## 3. question everything

go through every big picture decision we have made and question it. rank the top 10 big picture things i should maybe question, things you think i might not agree with, and things that are just really important that i should be aware of.

examples of questions to ask (use them as a vibe and come up with your own):

- what is this actually for? who will use it, and what do they need to feel or decide after using it?
- what are we measuring, and does that number really mean what we think? what would the number be if things were working perfectly?
- what do we think we have, but actually don't have?
- what should be good, but is actually bad?
- what is completely missing that we never talked about?
- what did we just take for granted? what are the unknowns?
- is this a real problem, or did someone guess? did anyone ever actually say this, or did we make it up?
- is this abstraction earning its place, or is it complexity we added because it felt clean?
- if this was 10x simpler, what would it look like? what would we lose? probably less than we think.
- is this rule there because of something that happened a lot, or because of one random case once?
- are we optimizing for our own tests and examples instead of the real thing (overfitting)?
- if a fresh agent with zero context picked this up, would it understand it and get the same result?
- what would make this fail in the real world that it doesn't fail on here?

## 4. simplify ruthlessly

i think the biggest problem in most projects is too much stuff that no one really understands anymore, including you. the way people work with ai is: ask for a thing, it gets added, something breaks, a patch gets added on top, repeat. every step makes sense locally, but no one ever zooms out, and after a while everyone forgets why the earlier stuff exists. so after a while the core abstractions and data objects (the main things everything is built around, like the main data format, the main steps, the main sections) are extremely overly complex or don't fit what we actually need anymore, and there are layers of slop and patches that no one has questioned. assume this is true here until you've checked. then ruthlessly get rid of it, don't add another layer on top. too much code, too many rules, too many slides, too many sections, too many steps. when there's too much, things go wrong and you don't even see what's wrong.

so question every single big picture abstraction (the main building blocks and how the thing is split up) and rewrite them so they are simpler. remove the number of cases. aim to cut the size by 2-4x while it works as well or better. for example:

- in code: if there are 5,000 branches (if/else cases) today, aim for 2,000. cut lines of code by 2-4x. remove dead code and dependencies that aren't needed. write clear, very strictly typed code with zero type errors. use a lot of linting: look online for what linting rules you need for ai models, and follow them. use discriminated unions (one type per kind of thing, with a field saying which kind it is) and exhaustive switches, so adding a new kind is a type error everywhere that doesn't handle it yet. really question every single core object and make sure it's solid, with very few ways things can go wrong. a few good abstractions, not too many, since bad abstractions make code even harder to follow. rename things so they are simple to follow. the end-to-end flow should be very clear and simple, so you can easily follow what's happening.
- in a rewrite: first write tests for what we expect, including the things i asked for before. as few tests as possible with as much coverage as possible. then rewrite, and check the behavior is exactly the same with way less complexity. you'll probably find a bunch of bugs along the way; fix them after, separately, so we know what changed. be very, very careful here. we don't want to drift into a bunch of new problems.
- drop the advanced stuff. most "advanced" things were added for a problem we don't have yet, or had once. for each one, ask: what breaks if we just delete it? concrete things to look for:
  - caches, retries, fallbacks, queues and background jobs: delete them and measure. if nothing gets slower or breaks, they stay deleted.
  - two ways of doing the same thing (two formats, two code paths, two versions of a concept, like "levels" and "rounds"): keep one, delete the other.
  - config options, flags and settings nobody changes: hardcode the one value we actually use.
  - generic frameworks, plugin systems and "flexible" layers built for a future that never came: replace them with the plain direct version.
  - state that is saved, synced or copied in several places: put it in one place, and whole problems like saving and syncing disappear ("why do we ever need saving??").
  - heavy tools and services when a simple one does the job: use the simplest setup that still gives maximum performance. don't rewrite in a fancier language or stack.
  - local optimizations, special cases and workarounds for one example: remove them and fix the general thing instead.
  - in docs, slides and processes: appendices, backup slides, "for completeness" sections, approval steps and handoffs that never change the outcome. if you're not sure, delete it in a branch, run the tests and the obvious checks, and compare. the burden of proof is on keeping things, not on removing them.
- in a doc or presentation: half the sections, one idea per slide, cut every word that doesn't change what the reader understands.
- in a process or plan: fewer steps, fewer handoffs, fewer people who need to touch it.

but no hacks just to get the size down. and ask yourself honestly: "are you sure this simplifies? or did it just move the complexity into 10 files you now have to read?" simpler means easier to understand, not just shorter.

always prefer removing. if you can't remove, edit. only add when it's really necessary. every single thing you add that isn't strictly needed is just waste.

one source of truth for everything. one fact in one place, and everything else points to it instead of duplicating it.

same thing for instructions, docs and prompts. too many rules make the model dumb. go through every rule and flag the ones that are extra, duplicated, not needed, not important, too much complexity for no real gain, destructive, weird, or probably already the default. include more than you think. then remove them. keep the high level vibe and meta reasoning (what is this for, who reads it, what should they get out of it) at the top, and structure at the bottom.

## 5. make everything people see or use dead simple

anything a person looks at or clicks (an app, a dashboard, a doc, a slide, a report, a video) should be extremely simple to understand, extremely simple to get an overview of, and extremely simple to navigate. if i look at it for 2 seconds i should understand what's happening and what my choice is. if i have to think about how to use it, it's wrong.

- one thing per screen, one idea per slide, one decision at a time. the most important thing is big and at the top, things that matter less get smaller and go to the side. extra detail goes behind a click or a hover, not on the main view.
- beauty means removing. look at how the best products fit 10 buttons without covering 90% of the screen. an icon and a number instead of a label and a sentence. nuke every subheader that's not required. every explanation minimal, plain simple english, only for what isn't obvious. no cringe taglines.
- introduce things slowly and in order, bottoms up, so it's abundantly obvious what is happening. the first thing someone sees should be the most obviously great thing.
- show things only when they matter. big moments get attention, small stuff never pops up. never pop things into my face.
- nothing ever jumps, flickers, shifts or overlaps. same sizes from step to step. everything aligned, same paddings, same icons, same words for the same thing everywhere. i HATE when things are not aligned.
- never an empty wait. load what's needed upfront, show real progress when something is slow, and a button can't be pressed twice while it's working.
- it works for the real person on their real screen: phone, laptop, big screen. nothing overflows, nothing is cut off.
- it's all clicking: no text that gets selected by accident, popups close when you click outside them, choosing something never jumps away on the first click.

then actually look at it. take screenshots at every size, use it like a first time user, and ask "is this messy? is this confusing? would someone get it in 2 seconds?" if not, remove things until they would.

## 6. prove it, don't assume it

i think a lot of the time models are too overconfident that things work. so prove it.

start with the obvious checks, they're a lie detector. if something that should obviously be 100% isn't 100%, or something that should obviously be 0% isn't 0%, something is completely wrong, and you start there. for example: numbers should add up to the total. if you feed something the perfect input it should obviously work, and garbage input should obviously fail. if you're testing an ai system (for example with an eval), giving it the perfect answer should mean it succeeds every time, confidently wrong information should mean it fails, and no information at all shouldn't beat guessing. if a presentation claims something, the source should actually say that.

look at the full thing, not just the summary or the final score. read the full outputs, the full source documents, the full transcripts, and if you have them, the full traces (the step by step log of what an agent or program actually did). you need to know what actually happened and why, otherwise you don't know why something is wrong.

when there's a lot of output (rows of data, generated files, results, claims), pick like 100 random samples and check that everything actually looks exactly like you imagined. samples are for checking and trying ideas, the real run should be exhaustive.

don't replay a known path and call it tested. actually use the thing end to end from scratch like the real person would and see what breaks. for an app, click through every main screen. for a doc or presentation, read it cold as the person it's for and see where you get lost. if you can, send out fresh agents with zero context to do this.

when you compare two versions, do it blind and isolated, so whoever judges doesn't know which is which, and the ones being tested don't know about each other.

for every claim you make, tell me if it's proven or guessed, and how confident you are. "no data" is way better than a guess. if you haven't checked everything, say exactly what you didn't check.

don't be opinionated with little evidence. count things. say how many times something happened and when. something seen once is an observation, not a rule. only become opinionated when you see it happen again and again. no "always" and "never" unless it's really true, use numbers and dates instead.

no ai slop in anything people will see or use: results, writing, visuals, slides, ui, code, data. do online research about what is ai slop for this kind of thing and make sure we are not that. before you call anything done, ask yourself "is this ai slop? well then i'm mode collapsed, so broaden my horizons" and redo it so it feels natural, real, and made by someone with taste.

really try your fixes before assuming they work. compare before and after (with a benchmark or test if you have one) to make sure the result is as good or better. we don't want to lose quality anywhere.

## 7. how to actually do the work

perfect a small slice end to end first. for example the first few days of data, one section of the doc, one screen of the app, one customer. find every issue in that slice, fix the thing that generates it (not just the output), and only then scale up.

when something goes wrong, fix it from a zoomed out view with the minimal general edit. no special cases for one example, no super specific rules you can't explain. if the fix only works for this one case, it's not the fix.

ask me all your questions upfront, in one batch, then keep going. explore and try things yourself first, and only ask about the stuff that is a real fork in the road. don't ask for confirmation on things i already clearly asked for. but anything risky or external (sending things to people, deleting things, spending a lot) you check with me first.

don't stop. if you think everything is perfect, run more tests, check more outputs, try more random cases, and keep going until it really is perfect. if you're blocked, say exactly what's blocking you and keep doing everything else.

## 8. how to talk to me

explain everything bottoms up, in plain simple english, in a way where i read it once and get it. i should have a strong feeling of "wow i really get it this time". if you use a technical word, explain it in plain english first and put the word in parentheses.

be hyper concrete. use real examples and real numbers from the project. use direct quotes when you can.

first sentence summarizes the whole thing. then numbered points with newlines, never dense lists mashed together.

no filler, no padding.

when you give me lists to react to, number every item uniquely so i can just answer "1. yes 2. drop 3. wdym".

## 9. what i want back first

1. my real intent, in a few sentences, in my wording
2. the top 5 big picture things i should question, ranked
3. a gap list in sections: what's missing, what we think we have but don't, what should be good but is bad, blind spots we never talked about
4. 5 high variance options for where to take this, and which one you'd pick and why
5. the simplification plan, with real numbers (before and after)
6. the obvious checks you ran and what they showed, proven vs guessed
7. all your questions for me, in one batch

then keep working on everything that doesn't depend on my answers.

and end that first message with one simple line like "or should i just go ahead and fix everything?" so i don't have to make any decisions if i don't want to. if i say yes, use your best judgment on every question above and just go.
```

## Make it look professional
stage: build
when: When building a 3D game, video or anything visual in one shot. Add it to the end of your prompt.

### @alexalbert__
source: https://x.com/alexalbert__/status/2135109365401309225
why: Makes the agent look at its own output, fix the worst part and repeat, instead of stopping at the first working version.

```prompt
I want this to be at the level of quality where someone who does this for a living would be impressed. You have as many hours as you need and I'd like you to take your time. I won't be around to answer questions so make the creative calls yourself.

Start by studying references of the real thing and get a rough version working end to end. Then spend most of your time looking at what you made and improving it. Render it, zoom in, and compare it to your references. Check back-to-back frames for flicker and strange motion. If it's interactive, play with it like I would. Fix whatever looks worst and then look again.

I'll notice small details like if one tree or the water in the background looks fake. If something still looks off after a few tweaks, it's fine to throw it out and rebuild it.

When you think you're done, treat that as your first draft. Have a fresh subagent critique the frames like a picky expert would and then take another full pass.

Use quick previews while you work and leave enough time for a really sharp final render. Look over that final version too and tell me what's still weak or what you couldn't check.
```

## Fix flaky tests for good
stage: debug
when: When CI fails at random and people just hit re-run. The weekly part needs a tool that can schedule tasks.

### @bcherny
source: https://x.com/bcherny/status/2135821793848156191
why: Asks for root causes instead of retries, and points the agent at real CI data to find them.

```prompt
fix the root causes for all our flakies. use the data from ci to find flakes. be exhaustive. do it weekly.
```

## Find the 10x speedup
stage: perf
when: When the code works but is slow and the obvious fixes are done.

### @tobi
source: https://x.com/tobi
why: Tells the model a big win exists, so it keeps looking instead of settling for small tweaks.

```prompt
Hey my really cracked engineering friend had a look at what we're doing here and told me there was like a 10x improvement in runtime speed and I just can't find it. Can you help?
```

## Speed up CI
stage: perf
when: When slow CI is holding up every merge. May open many PRs.

### @theo
source: https://x.com/theo/status/2136193768747589704
why: Sets a 4x target and makes every PR state its time saved, cost saved and risk.

```prompt
I am tired of our CI being so slow. I know we can make it at least 2x faster. Aim for 4x.

Find places to break things up and parallelize. Use the T3 Code repo on Github for inspiration, they've managed to get releases across half a dozen platforms built in under 10 minutes.

If we're still on stock Github Actions or something similarly slow, evaluate faster platforms like Blacksmith and Depot to help speed things up even further.

Open PRs for the wins you find. Label each one "CI Win" at the top of the description, and clearly state the following near the top:

1. The immediate improvement, i.e. "2m31s -> 1m54s (x% reduction)

2. Estimated time and cost savings over 30 days in the codebase (30 days: 852 hours -> 205 hours (~$85 in savings)

3. Risk associated with merging (high, medium or low)

Rank all the PRs you open in your response to me, sorted by size of win and risk (high win low risk at top). If you find enough wins, ask me for permission and I'll let you start to auto merge the low risk ones
```

### @bcherny
source: https://x.com/bcherny/status/2135821801209184764
why: One line with a number to hit, and it leaves the how to the agent. The weekly part needs a tool that can schedule tasks.

```prompt
optimize 90th percentile ci time to be <5 mins, and keep tuning it weekly
```

## Purge useless tests
stage: test
when: When the test suite is slow, flaky and full of tests nobody trusts.

### @theo
source: https://x.com/theo/status/2136193767246094538
why: Finds the tests that caught real mistakes first, then cuts the rest and proves it with before and after numbers.

```prompt
The tests in this repo are slow, flaky and full of junk. I want a purge. I bet half of them could go and nobody would notice.

Get a baseline first: total test time, CI wall time and how often CI fails for no good reason. Run the full suite 10 times to catch the flakes.

After that, I want you to hunt through all the CI failures we've had in real PRs and my own agent use locally over the last 30 days. Find tests that actually caught mistakes or prevented regressions. Flag those as "good tests"

Then use a workflow with a swarm of small, cheap agents to mark remaining tests as keep, trim or delete. Delete tests that can't fail, repeat what the types already prove, test the framework instead of our code or check that a removed feature is still gone (yes those really exist).

Don't come back until you have one PR with before and after numbers. If CI wall time didn't drop, find out what's holding it up and fix that too.
```

## Cleanup pass
stage: review
when: After the agent finishes a diff, before you review it.

### @mitchellh
source: https://x.com/mitchellh
why: Asks for net less code and allows "nothing to simplify" as an answer.

```prompt
Now do a pass through this diff and look for any simplification opportunities (result in net less code). We want to avoid overdefensive validations that are already asserted ahead of time or result in acceptable errors downstream. We want to avoid overly generalized functions or small one-time-use helpers. We want to avoid tests that are redundant or not valuable enough. There may be none. If so, just say so.
```

## Slop audit
stage: review
when: When a codebase has a lot of AI-written code and you want to know what can go.

### @theo
source: https://x.com/theo/status/2136193762397438207
why: Has a second agent try to prove each piece of code is needed, and changes nothing until you have seen the report.

```prompt
I'm sending you deep on a SLOP AUDIT. Use a workflow with tons of subagents. Leave no stone unturned.

1. Search the web for real examples of the junk LLMs add to codebases and turn them into a catalog: tests that can't fail, wrappers that do nothing, comments that repeat the code, "legacy" support nobody needs, handling for cases that can't happen, the same logic written three times.

2. Read every source and test file in full against that catalog. No sampling.

3. Give every finding to a second agent whose job is to prove the code is needed. Imports aren't the only callers. Check config, entry points, build scripts, dynamic loading and anything other people install or fork.

4. Merge duplicates so each line is only counted once.

Don't change any code yet. Come back with the types of slop, where they are, how many lines can go, how risky each group is and any real bugs you found along the way.
```

## API and docs pass
stage: docs
when: After the code works, before anyone else reads it.

### @mitchellh
source: https://x.com/mitchellh
why: Holds inline docs and names to the standard of public developer documentation.

```prompt
Lets do an API and documentation pass (inline) on all of this diff. Make sure its documented in idiomatic fashion, as if this were going to be released as public developer documentation. We want high quality, readable, well explained, not complicated documentation. Avoid emdashes, overuse of semicolons, jargon, etc. We also want to make sure any new/changed variable, function, class, etc. names are idiomatic {{language}}.
```

## Incremental commits
stage: ship
when: When one big diff is ready to commit.

### @mitchellh
source: https://x.com/mitchellh
why: Turns one big change into reviewable steps without micro-commits.

```prompt
Break this work down into incremental commits on top of each other. We don't want anything too small, but we don't want one mega commit either. We want to prioritize each commit shipping incremental work that is reviewable.
```

## Write a handoff prompt
stage: agents
when: When a plan is agreed and another agent will do the work.

### @mitchellh
source: https://x.com/mitchellh
why: Gets a paste-ready brief and tells the agent to trust the one receiving it.

```prompt
This plan sounds good. Make me a handoff prompt for another highly capable, trusted agent to work on as a markdown artifact. I'll copy and paste it myself. Don't be overly defensive, trust the agent.
```

## Speed up slow tool calls
stage: agents
when: When your agent spends more time waiting than working. Needs saved session history, and may open many PRs.

### @theo
source: https://x.com/theo/status/2136193757372686745
why: Finds slow spots from your real sessions, then ranks the fixes by win and risk.

```prompt
Audit my history using agents in this codebase and find places where tool calls were slow. How much time is spent waiting on things? What things can we speed up by 10x? Open PRs for all the wins you find, and rank them by size of win and level of risk (high, medium and low). Label them all "TOOL CALL WINS" at the top of the description.
```

## Cut compute so more agents can run
stage: agents
when: When parallel agents max out your CPU or RAM. Needs saved session history, and may open many PRs.

### @theo
source: https://x.com/theo/status/2136193755938222190
why: Looks for real bottlenecks in past sessions instead of guessing, and covers workflows as well as code.

```prompt
Audit my history using agents in this codebase and find places where we were bottlenecked by CPU, RAM and compute availability. How can we optimize our codebase and our workflows to use less compute? Open PRs for all the wins you find, and rank them by size of win and level of risk (high, medium and low). Label them all "COMPUTE WINS" at the top of the description.
```

## Turn your history into evals
stage: agents
when: When your agents keep failing in the same ways. Needs saved session history. Edit the last paragraph to fit your own plan.

### @theo
source: https://x.com/theo/status/2136193760891724100
why: Rebuilds real failures as a test, confirms they still fail, then improves prompts, skills and tools against that score.

```prompt
I want you to go through my entire history across the fleet, take all the failure cases you see popping up regularly, and help me turn them into an eval we can use to improve the quality of the tooling inside of this project. Ideally, we should be able to recreate the specific failure points our agents ran into with everything from the skills to the tools to the system prompt to the Claude and agentmd all included in a simple to edit and modify test environment.

Once you have stripped these use cases out and turned them into an eval, confirm that they still fail the way they did in my real-world usage. Once you have succeeded in this, I want to make them better. We should start iterating on those system prompts, on the skills, on the tools, in order to take a bad score in our own eval up to be as high as possible.

Make sure you actually use Claude Code directly in this eval because I want to take advantage of my subsidized tokens through my subscription. It resets in 4 hours, so do as much of this as you can until then and parallelize heavily.
```
