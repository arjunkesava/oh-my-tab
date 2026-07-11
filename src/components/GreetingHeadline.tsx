import { useMemo } from "react";

const GREETINGS = [
  "What are we working on today?",
  "What's the plan?",
  "What would you like to do?",
  "What would you like to figure out?",
  "What are you thinking about?",
  "What would you like to explore?",
  "What's next?",
  "Where should we start?",
  "What's the challenge today?",
  "What brings you here today?",
  "What would you like to accomplish?",
  "What are we tackling today?",
  "Ready when you are.",
  "What's on your agenda?",
  "What's the focus today?",
  "What can I do for you?",
  "What's on the list today?",
  "What are we diving into?",
  "What are you curious about?",
  "What would you like to create?",
  "Need a hand with something?",
  "What's the first thing on your mind?",
  "Where would you like to begin?",
  "What can we solve together?",
  "What's the goal today?",
  "What's on your mind?",
  "What's on the agenda today?",
];

export function GreetingHeadline() {
  const greeting = useMemo(
    () => GREETINGS[Math.floor(Math.random() * GREETINGS.length)],
    []
  );

  return (
    <h1 className="greeting-headline flex justify-center mb-2 text-5xl font-bold text-center">
      {greeting}
    </h1>
  );
}
