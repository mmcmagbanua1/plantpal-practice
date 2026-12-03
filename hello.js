console.log("PlantPal is growing!");

const plants = ["Amaryllis", "Red Spider Lily", "Sunflower", "Nerine", "Fern", "Lilypad"];

plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

const readings = [
  { name: "Amaryllis", moisture: 22 },
  { name: "Red Spider Lily", moisture: 15 },
  { name: "Sunflower", moisture: 64 },
  { name: "Nerine", moisture: 30 },
  { name: "Fern", moisture: 18 },
  { name: "Lilypad", moisture: 45 },
];

// Dry soil is defined as moisture strictly below 30 (< 30), so Peace Lily (30) is excluded from watering.
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));