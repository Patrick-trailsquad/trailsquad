import nightImage from "@/assets/squad-training-14.png.asset.json";
import tourDe3LakesImage from "@/assets/tour-de-3-lakes-training.png.asset.json";
import tourDeMoenImage from "@/assets/tour-de-moen-training-2.png.asset.json";
import tourDeKullenImage from "@/assets/tour-de-kullen-training.png.asset.json";
import { assetUrl } from "@/lib/assetUrl";

// Preliminary descriptions and existing illustrative photos until final content is ready.
export const TRAINING_SESSIONS_2027 = [
  {
    title: "Træningssession #15\nTour de 3 Lakes",
    month: "",
    date: "6 februar 2027",
    dateTime: "2027-02-06",
    meetingTime: "09:00",
    endTime: "11:30",
    isActive: true,
    location: "Tour de 3 lakes",
    meetingPlace: "Farum Station",
    description: "Vi skal ud på et længere social run, hvor vi rammer så mange søer vi kan på 25 km! Vi starter med Farum Sø, tager dernæst den fede del af Furesøen, for så at løbe en runde om Bagsværd Sø. Og så retur til Farum Station. Vi satser på et fornuftigt pace 5:30 ⏱️",
    image: assetUrl(tourDe3LakesImage),
  },
  {
    title: "Træningssession #16\nDyrehaven by Night",
    month: "",
    date: "26 februar 2027",
    dateTime: "2027-02-26",
    meetingTime: "23:00",
    endTime: "02:00",
    isActive: true,
    location: "Dyrehaven by Night",
    meetingPlace: "\nPeter Lieps Vej 5",
    description: "Nogle ultraløb er så lange, at man ikke slipper for at løbe gennem natten. Det er bare sjældent, at man får trænet den slags. Derfor laver vi et unikt træningspas, hvor man både får mørket og trætheden med! Vi sørger for drikkevarer og energi i løbet af natten. Vi slutter cirka kl. 02 natten til den 27. februar.",
    image: assetUrl(nightImage),
  },
  {
    title: "Træningssession #17\nTour de Møn",
    month: "",
    date: "17 april 2027",
    dateTime: "2027-04-17",
    meetingTime: "10:00",
    endTime: "13:00",
    isActive: false,
    location: "Tour de Møn",
    meetingPlace: "\nGeoCenter Møns Klint",
    description: "Kunne du tænke dig en træningstur med vanvittige udsigtspunkter, solide højdemeter og løb gennem et UNESCO-beskyttet landskab?\n\nWell… Så tag med os på træningstur til Øst-Møn!\n\nVi skal ud på en 20 km trailtur, der tager os rundt i det spektakulære landskab omkring og på Møns Klint – naturligvis med en tur op på det legendariske Aborrebjerg undervejs.\nEfter løbet afslutter vi med mad og rehydrering.\n\n\nVi arbejder på pickup fra København - stay tuned for mere info.",
    image: assetUrl(tourDeMoenImage),
  },
  {
    title: "Træningssession #18\nTour de Kullen",
    month: "",
    date: "15 maj 2027",
    dateTime: "2027-05-15",
    meetingTime: "08:00",
    endTime: "12:00",
    isActive: false,
    location: "Tour de Kullen",
    meetingPlace: "Pickup i KBH TBD",
    description: "Heja Sverige! Vi tager til Kullen for at få svenske højdemeter i stængerne. Vi løber +20 km af UTMB Kullamannen ruten - den fede del i skoven og langs vandet. Du skal kunne følge med i et fornuftigt pace 5:30 for at det bliver sjovt og overkommeligt. \n\n\nDet præcise afhentningssted i København og flere praktiske detaljer følger. Hvis der er en mindre egenbetaling til at dække transport og færge vender vi retur med - det afhænger lidt af, om vi får masseret de rette sponsorer!",
    image: assetUrl(tourDeKullenImage),
  },
];