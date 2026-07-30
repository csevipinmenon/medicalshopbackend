// One-time script to populate the database with sample medicines.
// Run with: node utils/seedMedicines.js
require("dotenv").config();
const connectDB = require("../config/db");
const Medicine = require("../models/Medicine");

const sampleMedicines = [
  { name: "Paracetamol 500mg", description: "Fast-acting relief from fever, headache and body pain.", category: "Pain Relief", manufacturer: "HealWell Pharma", price: 35, stock: 200, image: "" },
  { name: "Ibuprofen 400mg", description: "Anti-inflammatory tablet for pain and swelling relief.", category: "Pain Relief", manufacturer: "MediCore", price: 48, stock: 150, image: "" },
  { name: "Amoxicillin 500mg", description: "Broad-spectrum antibiotic for bacterial infections. Requires prescription.", category: "Antibiotics", manufacturer: "BioGen Labs", price: 120, stock: 80, image: "", requiresPrescription: true },
  { name: "Vitamin C 1000mg", description: "Immunity-boosting daily supplement with citrus flavor.", category: "Vitamins & Supplements", manufacturer: "NutriPlus", price: 199, stock: 300, image: "" },
  { name: "Multivitamin Tablets", description: "Complete daily multivitamin for adults.", category: "Vitamins & Supplements", manufacturer: "NutriPlus", price: 249, stock: 250, image: "" },
  { name: "Cetirizine 10mg", description: "Antihistamine for allergy, sneezing and cold relief.", category: "Cold & Flu", manufacturer: "AllerCare", price: 40, stock: 180, image: "" },
  { name: "Cough Syrup 100ml", description: "Soothing syrup for dry and wet cough.", category: "Cold & Flu", manufacturer: "HealWell Pharma", price: 85, stock: 90, image: "" },
  { name: "ORS Sachets (Pack of 5)", description: "Oral rehydration salts for dehydration and diarrhea.", category: "Digestive Health", manufacturer: "MediCore", price: 60, stock: 120, image: "" },
  { name: "Antacid Tablets", description: "Fast relief from acidity, heartburn and indigestion.", category: "Digestive Health", manufacturer: "GastroFix", price: 55, stock: 140, image: "" },
  { name: "Aloe Vera Gel 200g", description: "Soothing gel for sunburn, dry skin and minor irritation.", category: "Skin Care", manufacturer: "PureDerm", price: 150, stock: 100, image: "" },
  { name: "Antiseptic Cream 30g", description: "Prevents infection in minor cuts, burns and wounds.", category: "First Aid", manufacturer: "SafeGuard", price: 65, stock: 130, image: "" },
  { name: "Sterile Bandage Roll", description: "Breathable sterile bandage for wound dressing.", category: "First Aid", manufacturer: "SafeGuard", price: 45, stock: 200, image: "" },
  { name: "Baby Diaper Rash Cream", description: "Gentle barrier cream to soothe and protect baby's skin.", category: "Baby Care", manufacturer: "TinyCare", price: 180, stock: 90, image: "" },
  { name: "Baby Gripe Water 130ml", description: "Relieves colic, gas and hiccups in infants.", category: "Baby Care", manufacturer: "TinyCare", price: 95, stock: 110, image: "" },
  { name: "Glucometer Test Strips (25)", description: "Accurate blood glucose test strips for home monitoring.", category: "Diabetes Care", manufacturer: "GlucoCheck", price: 320, stock: 70, image: "" },
  { name: "Metformin 500mg", description: "Manages blood sugar levels in type 2 diabetes. Requires prescription.", category: "Diabetes Care", manufacturer: "GlucoCheck", price: 78, stock: 60, image: "", requiresPrescription: true },
];

const run = async () => {
  await connectDB();
  await Medicine.deleteMany({});
  await Medicine.insertMany(sampleMedicines);
  console.log(`Seeded ${sampleMedicines.length} medicines successfully.`);
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
