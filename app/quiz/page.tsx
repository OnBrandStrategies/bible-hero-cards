import type { Metadata } from "next";
import { Quiz } from "@/components/quiz";
import { listHeroes } from "@/lib/heroes";

export const metadata: Metadata = { title: "Make a card", robots: { index: false, follow: false } };

export default function QuizPage() {
  const heroes = listHeroes().map((hero) => ({
    id: hero.id,
    name: hero.name,
    epithet: hero.epithet,
  }));
  return (
    <main className="narrow">
      <Quiz heroes={heroes} />
    </main>
  );
}
