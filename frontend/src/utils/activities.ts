export type Activity = {
  id: number;
  title: string;
  sport: string;
  city: string;
  address: string;
  coachName: string;
  lat: number;
  lng: number;
  price: number;
};

export const activities: Activity[] = [
  {
    id: 1,
    title: "Coaching fitness",
    sport: "Fitness",
    city: "Paris",
    address: "Parc Monceau",
    coachName: "Alex",
    lat: 48.8790,
    lng: 2.3096,
    price: 20,
  },
  {
    id: 2,
    title: "Yoga en plein air",
    sport: "Yoga",
    city: "Paris",
    address: "Jardin du Luxembourg",
    coachName: "Nina",
    lat: 48.8462,
    lng: 2.3372,
    price: 15,
  },
  {
    id: 3,
    title: "Boxe débutant",
    sport: "Boxe",
    city: "Paris",
    address: "Canal Saint-Martin",
    coachName: "Sam",
    lat: 48.8722,
    lng: 2.3646,
    price: 25,
  },
];
