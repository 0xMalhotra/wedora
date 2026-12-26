import type { TemplateProps } from "./types";

/** Next 14 February that is at least 45 days away, so demo countdowns never run out. */
function demoYear() {
  const now = new Date();
  const candidate = new Date(now.getFullYear(), 1, 14);
  const days = (candidate.getTime() - now.getTime()) / 86_400_000;
  return days >= 45 ? now.getFullYear() : now.getFullYear() + 1;
}

const y = demoYear();

/** Sample couple shown in every live demo. */
export const demoInvite: TemplateProps = {
  brideName: "Priya",
  groomName: "Ashish",
  weddingDate: `${y}-02-14`,
  venue: "The Grand Palace",
  venueCity: "Udaipur, Rajasthan",
  brideParentsNames: "Mr. & Mrs. Sharma",
  groomParentsNames: "Mr. & Mrs. Rathore",
  events: [
    { name: "Mehendi", date: `${y}-02-13`, time: "4:00 PM", venue: "Poolside Lawns", dresscode: "Traditional" },
    { name: "Sangeet", date: `${y}-02-13`, time: "8:00 PM", venue: "Grand Ballroom", dresscode: "Cocktail" },
    { name: "Wedding", date: `${y}-02-14`, time: "6:00 PM", venue: "Main Terrace", dresscode: "Royal Traditional" },
    { name: "Reception", date: `${y}-02-15`, time: "7:00 PM", venue: "Chandni Hall", dresscode: "Black Tie" },
  ],
  photos: [],
  isPreview: true,
};
