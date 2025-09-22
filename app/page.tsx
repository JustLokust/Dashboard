'use client'
import DashboardCard from "./card";
import Footer from "./footer";
import { BackgroundGlobe } from './bg_animation';
import { Suspense, useEffect, useState } from "react";
import AddCard from "./addCard";
import { Functions } from "./lib/functions";


export default function Home() {
  const [cards, setCards] = useState<{ Name: string; IconLink: string; Link: string; id: number }[]>([]);

  const loadCards = async () => {
    const resultCards = await Functions.loadCards();
    setCards(resultCards);
  };

  useEffect(() => {
    loadCards();
  }, []);

  return (
    <div className="w-full justify-items-center">
      <div className="p-6 flex justify-center md:w-[60%] pt-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full justify-items-center">
          <Suspense>
            {cards.map((card) => (
              <DashboardCard
                id={card.id}
                title={card.Name}
                icon={<img src={card.IconLink} alt={"icon for " + card.Name} />}
                iconURL={card.IconLink}
                url={card.Link}
                refreshCards={loadCards}
                key={card.id}
              />
            ))}
          </Suspense>
          <AddCard refreshCards={loadCards} />
        </div>
      </div>
      <Footer />
      <BackgroundGlobe />
    </div>
  );
}
