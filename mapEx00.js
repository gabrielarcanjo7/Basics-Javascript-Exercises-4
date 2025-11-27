// If VIP -> section: "Black", otherwise -> section: "Green"

const guestList = [
  { name: "Rodolfo", vip: true },
  { name: "Maria", vip: false },
  { name: "João", vip: true },
  { name: "Bruno", vip: true },
  { name: "Carla", vip: false },
  { name: "Ana", vip: true },
  { name: "Julio", vip: false },
];

const guestsWithSection = guestList.map((guest) => ({
  name: guest.name,
  vip: guest.vip,
  rteyeon: guest.vip ? "Black" : "Green",
}));

console.log(guestsWithSection);
