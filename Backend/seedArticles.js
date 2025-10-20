import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Article from './models/Article.js';

dotenv.config();

const sampleArticles = [
  {
    title: "How to Treat Minor Burns at Home",
    content: "Burns are common household injuries that require immediate attention. First, cool the burn under running water for 10-20 minutes. Never use ice directly on the burn as this can cause further damage. After cooling, gently pat the area dry and apply a thin layer of antibiotic ointment. Cover with a sterile, non-stick bandage. For burns larger than 3 inches, or burns on the face, hands, feet, or genitals, seek medical attention immediately. Signs of infection include increased pain, swelling, redness, or pus. Change the bandage daily and keep the area clean. Avoid popping blisters as this increases infection risk.",
    category: "First Aid",
    tags: ["burns", "emergency", "home treatment", "wound care", "safety"]
  },
  {
    title: "Building a Shelter in the Wilderness",
    content: "When stranded in the wilderness, shelter is your top priority. Location is crucial - choose high ground to avoid flooding, but sheltered from wind. Look for natural features like rock overhangs or dense tree coverage. A basic lean-to shelter can be constructed using long branches leaned against a horizontal support. Cover with smaller branches, leaves, and debris for insulation. The shelter should be just large enough for your body to conserve heat. Line the ground with dry leaves or pine needles for insulation from the cold ground. In snow, dig a snow cave or build a quinzhee for superior insulation.",
    category: "Survival",
    tags: ["shelter", "wilderness", "survival skills", "camping", "emergency preparedness"]
  },
  {
    title: "Earthquake Safety: Before, During, and After",
    content: "Earthquake preparedness can save lives. Before: Secure heavy furniture to walls, create an emergency kit with water, food, and first aid supplies, and identify safe spots in each room (under sturdy tables, away from windows). During: DROP to your hands and knees, take COVER under a sturdy desk or table, and HOLD ON until shaking stops. If outside, move away from buildings and power lines. After: Check for injuries and damage, be prepared for aftershocks, and stay informed via battery-powered radio. If trapped, don't shout - tap on pipes or walls to signal rescuers. Have a family meeting place and out-of-state contact.",
    category: "Natural Disasters",
    tags: ["earthquake", "disaster preparedness", "safety", "emergency response", "natural disasters"]
  },
  {
    title: "Basic Car Maintenance: Changing Oil",
    content: "Regular oil changes are essential for engine longevity. You'll need: new oil (check manual for type and quantity), oil filter, wrench, oil pan, and funnel. First, warm up the engine for 2-3 minutes, then let it cool slightly. Jack up the car safely and locate the oil drain plug under the engine. Place the oil pan underneath and remove the plug - oil will drain out. While draining, remove the old oil filter (may need a filter wrench). Install the new filter, apply a thin layer of new oil to the gasket. Once drained, replace the drain plug. Lower the car and add new oil through the oil fill cap. Check the dipstick to ensure proper level. Start the engine and check for leaks.",
    category: "Technical Skills",
    tags: ["car maintenance", "oil change", "DIY", "automotive", "vehicle care", "maintenance"]
  },
  {
    title: "Finding and Purifying Water in Survival Situations",
    content: "Water is critical - you can only survive 3 days without it. To find water: look for green vegetation, follow animal tracks (they lead to water), or collect morning dew with a cloth. In mountains, look for valleys and follow them downhill. To purify water: Boiling is most effective - bring to a rolling boil for 1 minute (3 minutes at high altitude). Water purification tablets are compact and effective. A makeshift filter can be made with layers of sand, charcoal, and cloth in a container with a hole in the bottom. Solar disinfection: fill a clear plastic bottle and leave in direct sunlight for 6 hours. Never drink untreated water unless absolutely necessary.",
    category: "Survival",
    tags: ["water", "purification", "survival", "wilderness", "hydration", "emergency"]
  },
  {
    title: "CPR: Life-Saving Technique Everyone Should Know",
    content: "CPR (Cardiopulmonary Resuscitation) can double or triple survival chances. First, check if the person is responsive - tap shoulders and shout. If unresponsive, call emergency services immediately. Check for breathing - look for chest movement, listen for breath sounds. If not breathing: Place heel of one hand on center of chest, other hand on top. Keep arms straight and push hard and fast - 100-120 compressions per minute, at least 2 inches deep. After 30 compressions, give 2 rescue breaths (tilt head back, lift chin, pinch nose, breathe into mouth). Continue 30:2 ratio until help arrives. For children, use one hand; for infants, use two fingers. Hands-only CPR (compressions without breaths) is also effective.",
    category: "First Aid",
    tags: ["CPR", "emergency", "life-saving", "medical", "first aid", "rescue"]
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing articles
    await Article.deleteMany({});
    console.log('Cleared existing articles');

    // Insert sample articles
    await Article.insertMany(sampleArticles);
    console.log('Sample articles added successfully!');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();