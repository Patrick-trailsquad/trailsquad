import { Bus, Footprints, Moon, Plane, Tent, Trophy, Users, UtensilsCrossed } from "lucide-react";

type ItineraryItem = { icon: React.ComponentType<{ className?: string }>; text: string };

const days: { day: number; date: string; title: string; items: ItineraryItem[] }[] = [
  {
    day: 1,
    date: "onsdag 3. november 2027",
    title: "✈️ Udrejse & bivouac",
    items: [
      { icon: Plane, text: "Fly fra København til Oujda" },
      { icon: Bus, text: "Transfer fra lufthavnen ud til lejren i ørkenen" },
      { icon: Tent, text: "Indkvartering i teltene og race briefing" },
      { icon: UtensilsCrossed, text: "Fælles middag i restaurantteltet" },
    ],
  },
  {
    day: 2,
    date: "torsdag 4. november 2027",
    title: "🏜️ Loop 1 — 32 km",
    items: [
      { icon: Footprints, text: "Samme rute for alle tre distancer — find rytmen i sandet" },
      { icon: UtensilsCrossed, text: "Buffet i lejren, når du kommer i mål" },
      { icon: Users, text: "Fys, osteopat og fodterapeut står klar i lejren" },
      { icon: Moon, text: "Aften under stjernerne" },
    ],
  },
  {
    day: 3,
    date: "fredag 5. november 2027",
    title: "🔥 Loop 2 — 20, 40 eller 62 km",
    items: [
      { icon: Footprints, text: "Dagen der skiller distancerne ad: 20 km, 40 km eller 62 km" },
      { icon: Users, text: "Vi hepper squaden i mål — uanset distance" },
      { icon: UtensilsCrossed, text: "Middag og tidligt i soveposen" },
    ],
  },
  {
    day: 4,
    date: "lørdag 6. november 2027",
    title: "🏁 Loop 3 — 32 km & fejring",
    items: [
      { icon: Footprints, text: "Sidste loop — samme 32 km for alle" },
      { icon: Trophy, text: "Målgang, medaljer og præmieoverrækkelse" },
      { icon: UtensilsCrossed, text: "Afslutningsaften i lejren" },
    ],
  },
  {
    day: 5,
    date: "søndag 7. november 2027",
    title: "👋 Hjemrejse",
    items: [
      { icon: Bus, text: "Transfer tilbage til Oujda lufthavn" },
      { icon: Plane, text: "Fly hjem til København" },
    ],
  },
];

const LaBoucle27Itinerary = () => (
  <div className="w-full">
    <h2 className="font-cabinet text-3xl md:text-5xl font-bold text-center text-on-dark mb-4">5 dage i Marokkos ørken</h2>
    <p className="text-center text-lg text-on-dark/70 mb-12 max-w-2xl mx-auto">
      Fire nætter i telt, tre loops og én fast lejr — du løber let hver dag
    </p>

    <div className="relative max-w-2xl mx-auto">
      <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-yellow" />
      <div className="space-y-10">
        {days.map((day) => (
          <div key={day.day} className="relative pl-16 md:pl-20">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-12 md:w-16 h-12 md:h-16 rounded-full bg-yellow flex flex-col items-center justify-center z-10 shadow-md">
              <span className="font-cabinet text-[10px] md:text-xs font-bold text-charcoal leading-none">DAG</span>
              <span className="font-cabinet text-lg md:text-2xl font-bold text-charcoal leading-none">{day.day}</span>
            </div>
            <div className="rounded-xl shadow-sm border bg-on-dark/10 backdrop-blur-md border-on-dark/20 p-5 md:p-6">
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-3">
                <h3 className="font-cabinet text-xl md:text-2xl font-bold text-on-dark">{day.title}</h3>
                <span className="text-sm font-medium text-on-dark/50">{day.date}</span>
              </div>
              <ul className="space-y-2.5">
                {day.items.map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <item.icon className="w-4 h-4 mt-1 shrink-0 text-on-dark/50" />
                    <span className="text-on-dark/85">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
    <p className="text-center text-xs text-on-dark/50 mt-10">
      Programmet er foreløbigt og følger arrangørens plan for 2027. Tider tilpasses flytider og vejret i ørkenen.
    </p>
  </div>
);

export default LaBoucle27Itinerary;
