// English words for the pitch deck: the page and the .pptx both read them. Keep in step with es.js.
(window.DECK_I18N = window.DECK_I18N || {}).en = {
 meta: { title: "Should: pitch deck", description: "The Should pitch deck: one person in charge, thirty-five AI agents doing the work.", lang_label: "Language" },
 ui: { h1: "Pitch deck", lede: "Eleven slides on what Should is and how it works.", download: "Download PowerPoint", back: "Back to Should", demo: "See the demo", slide: "Slide", file: "should-pitch-deck.en.pptx" },
 deck: [
  { kind: "cover", t: "Put your life goals on autopilot.", sub: "One person in charge. Thirty-five AI agents doing the work.", foot: "rodmjay.com/should" },
  { kind: "cols", t: "Every task gets one question: who does it?", sub: "Bills, appointments, filings and follow-ups arrive all week. A to-do list holds them, and you still have to do each one.",
    items: [["You", "Goes on your to-do list as one physical step."], ["An agent", "Done now. You get one line about it."], ["Someone else", "Goes on the Waiting on list. An agent follows up."]] },
  { kind: "chat", t: "You answer with 1, 2 or 3", sub: "There’s no app to open. Your staff texts you one thing at a time.", who: "Executive Assistant",
    msgs: [["them", "Good morning, Sam. Today: 2 meetings, gym at 5:30, groceries arrive at 6. Most important: car registration is due Friday."], ["them", "Put it on today’s list?\n1 yes, at lunch · 2 tomorrow · 3 already done"], ["me", "1"], ["them", "Done. Today at 12:15, 10 minutes, with the link."]], note: "Made-up example." },
  { kind: "ladder", t: "Every goal has a reason and a next step", sub: "A value at the top, a step you can take this week at the bottom.",
    items: [["Value", "Health: energy for the people I love"], ["Long term", "Stay fit enough to hike anywhere"], ["This year", "Run a 10K"], ["This quarter", "Run 5K without stopping"], ["This month", "Run three times a week"], ["This week", "Run Tuesday, Thursday and Saturday mornings"], ["Next step", "Run 3K Tuesday at 6:30 AM"]], note: "Made-up goal." },
  { kind: "staff", t: "Thirty-five agents, each with a written job", sub: "You deal with the Executive Assistant. Your coaches turn what you value into goals.",
    items: [["Money and paperwork", "Accountant\nFinancial Advisor\nLegal Advisor\nCompliance Officer"], ["Home and health", "Home Manager\nHealth Agent\nChef\nShopping Expert"], ["People", "Relationship Manager\nEvent Planner\nGift Concierge\nText Concierge"], ["Work", "Career Assistant\nBusiness Executive\nSoftware Architect\nDesigner"]], note: "Sixteen of the thirty-five." },
  { kind: "rows", t: "While you sleep, they start work",
    items: [["6:00", "Your day gets laid out"], ["6:15", "The money gets checked and bills flagged"], ["6:30", "The daily brief is written"], ["7:30", "Today’s mail gets read"], ["8:00", "Your morning text arrives"], ["All day", "Replies and missed calls are handled; drafts wait for your 1"], ["Sunday", "Nobody works."]] },
  { kind: "cols", t: "They do the legwork. You approve every send.", sub: "They use the channels you already use.",
    items: [["Text", "One thing per text. Answer 1, 2 or 3. A summary arrives every morning."], ["Email", "Files what’s handled and drafts replies. A draft stays a draft until you say send."], ["Calendar", "Your own appointments go straight on. Invites to other people wait for your yes."], ["Calls", "It can call you with a briefing and answer your questions."]] },
  { kind: "rows", t: "They work for you",
    items: [["Your yes", "Nothing gets bought, sent, booked or deleted until you approve that exact thing."], ["One question", "Every question comes with three options."], ["Quiet hours", "No texts from 9 PM to 8 AM, and nothing on Sundays."], ["No passwords", "No passwords or full account numbers are stored."], ["A record", "Every change shows who made it."]] },
  { kind: "grid", t: "Who it’s for",
    items: [["Overloaded professionals", "A staff that handles bills, appointments and follow-ups and brings you a short list."], ["Solo founders", "Agents for books, filings, research and drafts. You decide."], ["Co-parents", "The calendar and records kept for you, with drafted messages ready to send."], ["Builders", "Setup prompts for building your own agent staff. Not public yet."]] },
  { kind: "chips", t: "Built with parts you can get today", sub: "It runs on Claude, connected to services you already use, on a laptop at home.",
    items: ["Claude", "Claude Code", "Email", "Calendar", "To-do list", "Texting", "A database", "Browser", "Read-only APIs"] },
  { kind: "close", t: "Want a staff of your own?", sub: "I’m building this in public, and in 2028 I want to bring people to Costa Rica for a week to build theirs together. If that sounds like you, tell me.", items: ["rodmjay.com/should", "rodmjay.com/should/demo"], foot: "Rod Johnson" }
 ]
};
