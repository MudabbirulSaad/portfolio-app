import { portfolioData } from "@/lib/portfolio-data";

export default function Home() {
  const { hero } = portfolioData;

  return (
    <main>
      <h1>{hero.name}</h1>
      <p>{hero.role}</p>
    </main>
  );
}
