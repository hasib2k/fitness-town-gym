// All business facts come from the gym's Google Maps listing, Facebook page
// and the price poster it posted. Edit here to update the site.

export const gym = {
  name: "Fitness Town Gym",
  nameBn: "ফিটনেস টাউন জিম",
  since: "2020",
  rating: 4.6,
  reviews: 147,
  phone: "+880 1711-262253",
  phoneHref: "tel:+8801711262253",
  phone2: "+880 1727-082702",
  phone2Href: "tel:+8801727082702",
  whatsappNumber: "8801711262253",
  whatsappHref: "https://wa.me/8801711262253",
  email: "fitnesstowngymbd@gmail.com",
  facebook: "https://www.facebook.com/share/1AEYimd5P3/",
  maps: "https://www.google.com/maps/search/?api=1&query=Fitness+Town+Gym+Hazi+Nur+Nobi+Complex+Middle+Badda",
  mapEmbed: "https://www.google.com/maps?q=Fitness+Town+Gym,+Hazi+Nur+Nobi+Complex,+Middle+Badda,+Dhaka+1212&output=embed",
  address: "Level 02, Hazi Nur Nobi Complex, Progati Sarani",
  area: "Middle Badda, Dhaka 1212",
  landmark: "Opposite Lutfun Tower, in Hakim Shopping Complex",
  hours: { open: "7:00 AM", close: "11:00 PM", days: "Saturday to Thursday", closed: "Friday" },
  /* From the gym's own poster. */
  ladies: { from: "12:30 PM", to: "4:30 PM", days: "Saturday to Thursday", closed: "Friday" },
};

/* Membership offer from the gym's own poster. */
export const plans = [
  { name: "1 month", tag: "Feel the change", regular: 3500, offer: 1750, off: 50 },
  { name: "2 months", tag: "Stay on track", regular: 5000, offer: 2500, off: 50 },
  { name: "3 months", tag: "Kickstart your fitness", regular: 6500, offer: 3250, off: 50 },
  { name: "6 months", tag: "Build consistency", regular: 11000, offer: 5000, off: 55 },
  { name: "Yearly", tag: "Your best value", regular: 20000, offer: 8000, off: 60, best: true },
];
export const taka = (n: number) => `৳${n.toLocaleString("en-US")}`;

export const services = [
  {
    title: "Muscle building",
    tag: "Size",
    body: "Hypertrophy training on plate-loaded and selectorized machines, with the team on the floor to set up your split.",
    points: ["Plate-loaded SHUA machines", "Plate-loaded leg press", "Split built around your goal"],
    image: "/gym/shua-machine.jpg",
  },
  {
    title: "Weight lifting",
    tag: "Strength",
    body: "A gym with bench press champions on its wall. Barbells, a wooden lifting platform and racks of urethane dumbbells.",
    points: ["Wooden lifting platform", "Full urethane dumbbell racks", "Bench press and powerlifting work"],
    image: "/gym/winner.jpg",
  },
  {
    title: "Weight training",
    tag: "Foundation",
    body: "Learn the movements properly, then build on them week by week, from your first session onwards.",
    points: ["Technique first", "Progressive programming", "Certified trainers"],
    image: "/gym/dumbbell-rack.jpg",
  },
  {
    title: "Weight loss training",
    tag: "Burn",
    body: "Strength and cardio combined into a plan that takes the weight off and keeps it off.",
    points: ["Strength plus cardio", "Weekly progress checks", "Plan that fits your schedule"],
    image: "/gym/floor.jpg",
  },
  {
    title: "Cardio exercise",
    tag: "Engine",
    body: "A dedicated cardio corner for intervals, warm-ups and steady endurance work.",
    points: ["Spin bikes", "Interval sessions", "Warm-up and cool-down"],
    image: "/gym/spin-bike.jpg",
  },
  {
    title: "Cycling",
    tag: "Ride",
    body: "Spin bikes for hard intervals or long, steady rides, whatever the day calls for.",
    points: ["Max-Force spin bikes", "Intervals and endurance", "Low impact on joints"],
    image: "/gym/spin-bike.jpg",
  },
  {
    title: "Aerobics",
    tag: "Move",
    body: "High-energy aerobic sessions to build stamina, coordination and a habit that sticks.",
    points: ["Stamina and coordination", "Fat burning", "Fun with the community"],
    image: "/gym/community.jpg",
  },
];

export const gallery = [
  { src: "/gym/floor.jpg", alt: "Strength floor with the wooden lifting platform and dumbbell racks" },
  { src: "/gym/dumbbell-rack.jpg", alt: "Urethane dumbbell racks" },
  { src: "/gym/shua-machine.jpg", alt: "Plate-loaded SHUA machine" },
  { src: "/gym/team.jpg", alt: "The Fitness Town team in blue jerseys" },
  { src: "/gym/winner.jpg", alt: "Bench Press Championship 2022 winner" },
  { src: "/gym/champions.jpg", alt: "Two lifters with their medals and trophies" },
  { src: "/gym/medal.jpg", alt: "First place medal, 83 kg class" },
  { src: "/gym/leg-press.jpg", alt: "Plate-loaded leg press" },
  { src: "/gym/spin-bike.jpg", alt: "Spin bike and dip station" },
  { src: "/gym/rack-closeup.jpg", alt: "Barbell rack close-up" },
  { src: "/gym/dumbbell-10.jpg", alt: "10 kg urethane dumbbell" },
  { src: "/gym/celebration.jpg", alt: "Members celebrating at the gym" },
  { src: "/gym/community.jpg", alt: "The Fitness Town community" },
  { src: "/gym/flex-duo.jpg", alt: "Members at the gym celebration" },
  { src: "/gym/gym-cats.jpg", alt: "The gym cats" },
];
