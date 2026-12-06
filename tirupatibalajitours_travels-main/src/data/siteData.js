import { Car, Route, Landmark, Plane, Sparkles, MapPin, BriefcaseBusiness, Bus } from 'lucide-react';

export const phone = '+918688624758';
export const whatsapp = `https://wa.me/${phone}`;
export const whatsappBooking = (message = 'Hi, I would like to enquire about your travel services.') => `${whatsapp}?text=${encodeURIComponent(message)}`;
export const whatsappChat = (context = '') => {
  const base = `Hi! I'm interested in booking a cab/tour with Taxi in Tirupati.`;
  const contextLine = context ? `\nI'm currently viewing: ${context}` : '';
  const closing = `\n\nCould you please help me with availability and pricing?`;
  return `${whatsapp}?text=${encodeURIComponent(base + contextLine + closing)}`;
};
export const email = 'booking@taxi-in-tirupati.com';

export const images = {
  hero: 'https://res.cloudinary.com/znbhjevm/image/upload/f_auto,q_auto,w_800/v1786735401/33e36867-e1e5-4785-bbf1-8255a659662e.png',
  temple: 'https://taxi-in-tirupati.com/uploads/45-8d17421f-0c51-490c-9fd1-34615a6a9dbd.png',
  taxi: 'https://taxi-in-tirupati.com/uploads/20-39dd8a6a-1c70-433d-abb2-7a5491fddf57.png',
  place: 'https://taxi-in-tirupati.com/uploads/11-2294ffc1-24a6-4284-bd31-20ada6598736.png',
  srikalahasti: 'https://taxi-in-tirupati.com/uploads/10-f61277ef-a079-406d-ba99-422c467dcc3d.png',
  kanipakam: 'https://taxi-in-tirupati.com/uploads/11-2294ffc1-24a6-4284-bd31-20ada6598736.png',
  goldentemple: 'https://taxi-in-tirupati.com/uploads/12-113c0590-3a8d-4dfd-9ea4-c225fab55199.png',
  arunachalam: 'https://taxi-in-tirupati.com/uploads/13-78ba506e-406e-419e-9bd0-7310625bdb82.png',
  srisailam: 'https://taxi-in-tirupati.com/uploads/16-3544fc65-3444-4a2e-80bc-320384a75b9b.png',
  // Dedicated fallbacks for tour cards so these packages never render a broken image.
  kanchipuram: 'https://taxi-in-tirupati.com/uploads/11-2294ffc1-24a6-4284-bd31-20ada6598736.png',
  pondicherry: 'https://res.cloudinary.com/znbhjevm/image/upload/f_auto,q_auto,w_800/v1786735401/33e36867-e1e5-4785-bbf1-8255a659662e.png',
  tirumala: 'https://taxi-in-tirupati.com/uploads/45-8d17421f-0c51-490c-9fd1-34615a6a9dbd.png',
  tirupati: 'https://taxi-in-tirupati.com/uploads/20-39dd8a6a-1c70-433d-abb2-7a5491fddf57.png',
  tiruchanur: 'https://taxi-in-tirupati.com/uploads/22-c167177a-f7b2-4705-b622-c6d9cf88070f.png',
  etios: 'https://taxi-in-tirupati.com/uploads/57-etios.png',
  etiosAlt: 'https://res.cloudinary.com/znbhjevm/image/upload/v1790145956/tirupatibalaji/fleet/etios-alt.png',
  ertiga: 'https://taxi-in-tirupati.com/uploads/58-ertiga.png',
  crysta: 'https://taxi-in-tirupati.com/uploads/55-innova-crysta.png',
  crystaAlt: 'https://res.cloudinary.com/znbhjevm/image/upload/v1790145983/tirupatibalaji/fleet/crysta-alt.png',
  tempo12: 'https://taxi-in-tirupati.com/uploads/47-tempo-12.png',
  tempo17: 'https://taxi-in-tirupati.com/uploads/49-tempo-16.png',
  tempo20: 'https://taxi-in-tirupati.com/uploads/51-tempo-20.png',
  urbania16: 'https://taxi-in-tirupati.com/uploads/50-urbania-16.png',
  urbania12: 'https://taxi-in-tirupati.com/uploads/48-c1596832-8c82-4746-bb2f-92d4ab2ad812.png',
  bus27: 'https://taxi-in-tirupati.com/uploads/52-bus-27.png',
  bus40: 'https://taxi-in-tirupati.com/uploads/53-8e4ec778-70b3-4210-bb11-1076e16f4d9d.png',
  bus45: 'https://taxi-in-tirupati.com/uploads/54-bus-45.jpg',
  hycross: 'https://taxi-in-tirupati.com/uploads/56-ee040d23-3f76-4aba-aa1a-0ea6cee4ce2a.png',
  fortuner: 'https://taxi-in-tirupati.com/uploads/46-fcf15e93-d12b-4bf4-a54f-d8dd4f425802.png',
  carRental2: 'https://res.cloudinary.com/znbhjevm/image/upload/v1790146024/tirupatibalaji/fleet/car-rental-2.png',
  carRental3: 'https://res.cloudinary.com/znbhjevm/image/upload/v1790146030/tirupatibalaji/fleet/car-rental-3.png',
  tempoGeneric: 'https://res.cloudinary.com/znbhjevm/image/upload/v1790146039/tirupatibalaji/fleet/tempo-generic.png',
  vehicleGeneric: 'https://res.cloudinary.com/znbhjevm/image/upload/v1790146044/tirupatibalaji/fleet/vehicle-generic.png'
};

export const services = [
  [Car, 'Car Rentals in Tirupati', 'Economical and comfortable car rental service in Tirupati.', '₹2,880', 'car-rentals-in-tirupati'],
  [Bus, 'Tempo Traveller Rental', 'Spacious 12, 16 & 20 seater Tempo Travellers for group travel.', '₹5,100', 'tempo-traveller-rental-in-tirupati'],
  [Sparkles, 'Force Urbania Rental', 'Luxury 12 & 16 seater Force Urbania with modern interior comfort.', '₹10,000', 'urbania-traveller-rental-in-tirupati'],
  [Bus, 'Luxury Bus Rental', '27, 40 and 45 seater luxury AC buses for large groups and pilgrimages.', '₹12,000', 'bus-rental-in-tirupati'],
  [MapPin, 'Outstation Taxi Service', 'Reliable outstation cab services across South India at per km rates.', '₹15/km', 'outstation-taxi-in-tirupati'],
  [Landmark, 'Taxi Service in Tirupati', 'Punctual local taxi service for Tirupati temple and city trips.', '₹2,880', 'taxi-in-tirupati'],
  [Plane, 'Tirupati Airport Taxi', '24/7 dedicated pickup and drop services for Tirupati Airport.', '₹1,200', 'tirupati-airport-taxi'],
  [Car, 'Car for Rent (Day Hire)', 'Flexible full-day car hire for local travel, business and sightseeing.', '₹2,880', 'car-for-rent-in-tirupati-day-rentals']
];

// Vehicle names, capacities, indicative outstation rates and service notes are based on the official company website.
export const vehicles = [
  ['Sedan (Etios / Dzire)', '4+1 Seats', '2 Bags', images.etios, '₹15/km', 'AC · WITH DRIVER', 'SEDAN', 'Economical local and outstation travel for small groups.', '300 km minimum/day'],
  ['Maruti Ertiga', '6+1 Seats', '3 Bags', images.ertiga, '₹19/km', 'AC · WITH DRIVER', 'MUV', 'Comfortable family travel, temple visits and group trips.', '300 km minimum/day'],
  ['Toyota Innova Crysta', '7+1 Seats', '4 Bags', images.crysta, '₹23/km', 'AC · WITH DRIVER', 'PREMIUM SUV', 'Premium family, corporate and long-distance travel.', '300 km minimum/day'],
  ['Toyota Hycross', '7+1 Seats', '4 Bags', images.hycross, '₹32/km', 'AC · WITH DRIVER', 'PREMIUM SUV', 'Premium comfort for family, corporate and outstation journeys.', '300 km minimum/day'],
  ['Toyota Fortuner', '7+1 Seats', '4 Bags', images.fortuner, '₹43/km', 'AC · WITH DRIVER', 'PREMIUM SUV', 'Executive premium SUV travel for special and long-distance trips.', '300 km minimum/day'],
  ['Tempo Traveller 12', '12 Seats', '8 Bags', images.tempo12, '₹26/km', 'AC · WITH DRIVER', 'TEMPO TRAVELLER', 'Small group pilgrimages, local sightseeing and airport transfers.', '300 km minimum/day'],
  ['Urbania 12 Seater', '12 Seats', '8 Bags', images.urbania12, '₹45/km', 'AC · WITH DRIVER', 'PREMIUM URBANIA', 'Premium group travel with a modern cabin and enhanced comfort.', '300 km minimum/day'],
  ['Tempo Traveller 16', '16 Seats', '10 Bags', images.tempo17, '₹35/km', 'AC · WITH DRIVER', 'TEMPO TRAVELLER', 'Larger family groups, pilgrimages and South India tours.', '300 km minimum/day'],
  ['Urbania 16 Seater', '16 Seats', '10 Bags', images.urbania16, '₹48/km', 'AC · WITH DRIVER', 'PREMIUM URBANIA', 'Premium larger-group journeys, corporate travel and long-distance trips.', '300 km minimum/day'],
  ['Tempo Traveller 20', '20 Seats', '12 Bags', images.tempo20, '₹45/km', 'AC · WITH DRIVER', 'TEMPO TRAVELLER', 'Large group travel, events and extended pilgrimage tours.', '300 km minimum/day'],
  ['Mini Bus 27 Seater', '27 Seats', '15 Bags', images.bus27, '₹55/km', 'AC · WITH DRIVER', 'MINI BUS', 'Group pilgrimages, events, family outings and organized tours.', '300 km minimum/day'],
  ['Bus 40 Seater', '40 Seats', '20 Bags', images.bus40, '₹65/km', 'AC · WITH DRIVER', 'BUS', 'Large pilgrimages, institutions, corporate groups and events.', '300 km minimum/day'],
  ['Bus 45 Seater', '45 Seats', '22 Bags', images.bus45, '₹75/km', 'AC · WITH DRIVER', 'BUS', 'Maximum-capacity group tours, events and large pilgrimages.', '300 km minimum/day']
];

export const destinations = [
  ['tirumala', 'Tirumala', 'Sri Venkateswara Temple and the seven sacred hills.', images.tirumala, '₹2,499'],
  ['tirupati', 'Tirupati', 'A complete local temple and sightseeing experience.', images.tirupati, '₹2,999'],
  ['tiruchanur', 'Tiruchanur', 'Visit the sacred Padmavathi Ammavari Temple.', images.tiruchanur, '₹2,299'],
  ['srikalahasti', 'Srikalahasti', 'A revered Shiva temple and traditional pilgrimage route.', images.srikalahasti, '₹2,999'],
  ['kanipakam', 'Kanipakam', 'Sri Varasiddhi Vinayaka Temple near Tirupati.', images.kanipakam, '₹3,499'],
  ['golden-temple', 'Golden Temple', 'Vellore Golden Temple spiritual day tour.', images.goldentemple, '₹5,999'],
  ['arunachalam', 'Arunachalam', 'Sacred Annamalaiyar Temple pilgrimage.', images.arunachalam, '₹7,499'],
  ['srisailam', 'Srisailam', 'A memorable hill temple journey.', images.srisailam, '₹10,999']
];

const moreDestinationImages = [
  ['mysore','Mysore','https://taxi-in-tirupati.com/uploads/23-f11ed58f-ecd1-4f0a-9bae-a9a4f12f9003.png'],
  ['palakkad','Palakkad','https://taxi-in-tirupati.com/uploads/24-8be483a8-5767-4774-bf16-bbf8547dfb73.png'],
  ['kochi','Kochi','https://taxi-in-tirupati.com/uploads/25-4982b20a-6439-460b-8543-b7f4701db6ea.png'],
  ['coimbatore','Coimbatore','https://taxi-in-tirupati.com/uploads/26-77df45e7-3253-405e-a0d3-6438765060ad.png'],
  ['viyanagaram','Viyanagaram','https://taxi-in-tirupati.com/uploads/27-7c8ee721-ee4c-4c61-abbb-1cbea0245625.png'],
  ['pune','Pune','https://taxi-in-tirupati.com/uploads/28-848dbd80-4e3d-4758-83df-37b47760b587.png'],
  ['gujarat','Gujarat','https://taxi-in-tirupati.com/uploads/29-5994d514-59ee-4667-ad5e-1b0c025e416e.png'],
  ['maharastra','Maharastra','https://taxi-in-tirupati.com/uploads/30-36c2bc34-0ba0-455a-8f19-acab2ff9250d.png'],
  ['delhi','Delhi','https://taxi-in-tirupati.com/uploads/31-634bd484-005a-4159-a18f-252b480f3149.png'],
  ['kakinada','Kakinada','https://taxi-in-tirupati.com/uploads/32-1bf3c6f5-bf16-4e66-8f7e-8db9e4d796ef.png'],
  ['vizag','Vizag','https://res.cloudinary.com/znbhjevm/image/upload/f_auto,q_auto,w_800/v1786733443/010ec3bb-1834-4253-a8b5-fb1ee37b9b.png'],
  ['chennai','Chennai','https://taxi-in-tirupati.com/uploads/34-f0ef17ce-caab-45dc-aac2-5d1cfb917d95.png'],
  ['hyderabad','Hyderabad','https://taxi-in-tirupati.com/uploads/35-95f8f3fb-496a-4711-be13-224ad0fd3f60.png'],
  ['bangalore','Bangalore','https://taxi-in-tirupati.com/uploads/36-8cc38c53-23f6-4fae-9bd5-0879b2212923.png'],
  ['trichy','Trichy','https://taxi-in-tirupati.com/uploads/37-626867d8-7a51-4a31-ae66-7f1f7bf897c0.png'],
  ['thiruvananthapuram','Thiruvananthapuram','https://taxi-in-tirupati.com/uploads/38-1aa62ccd-7449-4ea9-879b-36d9e861d4ca.png'],
  ['thirunallar','Thirunallar','https://taxi-in-tirupati.com/uploads/39-a6c6e657-7d6a-4356-9fce-8185eca8f6b7.png'],
  ['thanjavur','Thanjavur','https://taxi-in-tirupati.com/uploads/40-90590760-eba9-462a-a7c8-3e8b50743708.png'],
  ['srirangam','Srirangam','https://taxi-in-tirupati.com/uploads/41-9f22f2e8-eff4-430a-b67b-021bdbdd056e.png'],
  ['rameswaram','Rameswaram','https://taxi-in-tirupati.com/uploads/15-324b7f65-5b9a-490e-adb5-c81416fb0d05.png'],
  ['pondicherry','Pondicherry','https://taxi-in-tirupati.com/uploads/17-ce934d82-a670-474a-91d9-2d7089abb2c3.png'],
  ['mahabalipuram','Mahabalipuram','https://taxi-in-tirupati.com/uploads/21-51d2c19a-22c0-41ce-b299-9ca4ba7cc078.png'],
  ['madurai','Madurai','https://taxi-in-tirupati.com/uploads/18-4db94717-d968-4688-8e3e-6d48b31613e0.png'],
  ['kumbakonam','Kumbakonam','https://taxi-in-tirupati.com/uploads/42-ac617c4f-5131-43c5-ac0d-b18f70b5ed5e.png'],
  ['kerala','Kerala','https://taxi-in-tirupati.com/uploads/43-a60cbb24-e65b-42b0-a95e-35ffcb4ffd4c.png'],
  ['kanyakumari','Kanyakumari','https://taxi-in-tirupati.com/uploads/19-e0e2138b-a218-4dfa-92bb-2c51919c4c8d.png'],
  ['kanchipuram','Kanchipuram','https://taxi-in-tirupati.com/uploads/14-896a9850-f84d-4db9-83cd-5133fe373dfc.png'],
  ['dhanushkoti','Dhanushkoti','https://taxi-in-tirupati.com/uploads/44-1c7b8df2-3fd0-446a-8de2-1de505a992b3.png']
];
moreDestinationImages.forEach(([slug,name,image], index) => destinations.push([slug, name, `A curated travel and temple experience in ${name}.`, image, `₹${(4999 + index * 500).toLocaleString('en-IN')}`]));

export const tours = [
  // 1-Day Tours
  ['Tirupati 1 Day Taxi Package', '1 Day', 'Tirupati → Padmavathi → Tirumala → Varahaswamy → Balaji Darshan → Kapila Theertham → Tirupati', '₹3,500', 'https://taxi-in-tirupati.com/uploads/60-tirupati-1-day-taxi.png'],
  ['1 Day Arunachalam Package', '1 Day', 'Tirupati → Kanipakam → Golden Temple → Arunachalam → Tirupati', '₹7,000', 'https://taxi-in-tirupati.com/uploads/61-arunachalam-1-day.webp'],
  ['Tirupati to Golden Temple Vellore Tour', '1 Day', 'Tirupati → Srinivasa Mangapuram → Kanipakam → Golden Temple → Tirupati', '₹5,000', 'https://taxi-in-tirupati.com/uploads/62-vellore-golden-temple.jpg'],
  ['Tirupati to Kanipakam Temple Tour', '1 Day', 'Tirupati → Vakula Devi → Srinivasa Mangapuram → Kanipakam → Tirupati', '₹3,580', 'https://taxi-in-tirupati.com/uploads/63-kanipakam-tour.jpg'],
  ['Tirupati 5 Local Temples Tour Package', '1 Day', 'Tirupati → Kapila Theertham → ISKCON → Govindaraja Swamy → Padmavathi → Srikalahasti → Tirupati', '₹3,800', 'https://taxi-in-tirupati.com/uploads/64-tirupati-5-local-temples.png'],
  ['Tirupati to Kanchipuram Taxi Service', '1 Day', 'Tirupati → Tiruttani → Kanchipuram → Varadaraja Perumal Temple → Kamakshi Amman Temple → Kailasanathar Temple → Tirupati', '₹5,000', 'https://taxi-in-tirupati.com/uploads/65-kanchipuram-taxi.png'],

  // 2-Day Tours
  ['Tirupati 2 Days Taxi Package', '2 Days', 'Tirupati → Tirumala → Balaji Darshan → Kapila Theertham → ISKCON → Govindaraja → Padmavathi → Srikalahasti → Tirupati', '₹7,500', 'https://taxi-in-tirupati.com/uploads/66-tirupati-2-days-taxi.png'],
  ['2 Days Arunachalam Package', '2 Days', 'Tirupati → Tiruttani → Kanchipuram → Arunachalam → Vellore → Kanipakam → Tirupati', '₹9,500', 'https://taxi-in-tirupati.com/uploads/67-arunachalam-2-days.png'],
  ['Tirupati to Mahabalipuram Taxi Service', '2 Days', 'Tirupati → Kanchipuram → Kailasanathar Temple → Vaikunta Perumal Temple → Mahabalipuram Beach → Pancha Rathas → Arjuna’s Penance → Shore Temple → Tirupati', '₹10,000', 'https://taxi-in-tirupati.com/uploads/68-mahabalipuram-taxi.png'],
  ['Tirupati to Golden Temple Arunachalam Kanchipuram Taxi Service', '2 Days', 'Tirupati → Kanipakam → Vellore → Arunachalam → Kanchipuram → Tiruttani → Tirupati', '₹9,500', 'https://taxi-in-tirupati.com/uploads/69-arunachalam-golden-temple-kanchipuram.jpg'],
  ['2 Days Tirupati to Madurai Tour Package', '2 Days', 'Tirupati → Madurai → Meenakshi Amman Temple → Madurai Sightseeing → Tirupati', '₹18,000', 'https://taxi-in-tirupati.com/uploads/70-tirupati-madurai-2-days.png'],
  ['Pondicherry Tour Package', '2 Days', 'Tirupati → Pondicherry → Promenade Beach → Rock Beach → French Colony → Paradise Beach → Auroville → Pondicherry Sightseeing → Tirupati', '₹10,000', 'https://taxi-in-tirupati.com/uploads/71-pondicherry-tour.png'],
  ['2 Days Tirupati to Srisailam Taxi Package', '2 Days', 'Tirupati → Srisailam → Mallikarjuna Swamy Temple → Bhramaramba Devi Temple → Srisailam Dam → Akkamahadevi Caves → Paladhara Panchadhara → Tirupati', '₹13,000', 'https://taxi-in-tirupati.com/uploads/72-tirupati-srisailam-2-days.jpg'],

  // 3-Day Tours
  ['Pancha Linga Tour from Tirupati', '3 Days', 'Tirupati → Srikalahasti → Kanchipuram → Chidambaram → Srirangam → Arunachalam → Vellore → Kanipakam → Tirupati', '₹19,500', 'https://taxi-in-tirupati.com/uploads/73-pancha-linga-tour.png'],
  ['3 Days Tirupati to Madurai Taxi Tour Package', '3 Days', 'Tirupati → Arunachalam → Srirangam → Madurai → Tirupati', '₹23,000', 'https://taxi-in-tirupati.com/uploads/74-tirupati-madurai-3-days.png'],
  ['3 Days Tirupati Pondicherry via Kanchipuram Tour Package', '3 Days', 'Tirupati → Tiruttani → Kanchipuram → Pondicherry → Auroville → Tirupati', '₹15,500', 'https://taxi-in-tirupati.com/uploads/75-tirupati-pondicherry-3-days.webp'],
  ['3 Days Tirupati Kanchipuram Temple Tour Package', '3 Days', 'Tirupati → Tirumala → Tiruttani → Kanchipuram → Tirupati → Srikalahasti → Tirupati', '₹13,500', 'https://taxi-in-tirupati.com/uploads/76-tirupati-kanchipuram-3-days.jpg'],
  ['3 Days Tirupati Srisailam Srikalahasti Taxi Package', '3 Days', 'Tirupati → Srikalahasti → Srisailam → Tirupati', '₹15,500', 'https://taxi-in-tirupati.com/uploads/77-tirupati-srisailam-srikalahasti-3-days.jpg'],
  ['3 Days Tirupati Golden Temple Taxi Package', '3 Days', 'Tirupati → Tirumala → Srinivasa Mangapuram → Kanipakam → Vellore → Tirupati → Srikalahasti → Tirupati', '₹13,000', 'https://taxi-in-tirupati.com/uploads/78-tirupati-golden-temple-3-days.png'],

  // 4-Day Tours
  ['4 Days Tirupati Temple Tour Package – South India Pilgrimage Tour', '4 Days', 'Tirupati → Tirumala → Kanipakam → Vellore → Arunachalam → Kanchipuram → Tiruttani → Srikalahasti → Tirupati', '₹16,500', 'https://taxi-in-tirupati.com/uploads/79-tirupati-4-days-temple-tour.jpg'],
  ['4 Days Tirupati to Madurai Meenakshi Temple Tour Package', '4 Days', 'Tirupati → Arunachalam → Srirangam → Madurai → Rameswaram → Tirupati', '₹29,000', 'https://taxi-in-tirupati.com/uploads/80-meenakshi-temple-4-days.png'],

  // 5-Day & 7-Day Tours
  ['Divine 5 Day South India Temple Tour Package', '5 Days', 'Tirupati → Tirumala → Srinivasa Mangapuram → Kanipakam → Golden Temple (Vellore) → Arunachalam → Srirangam → Kanchipuram → Tiruttani → Tirupati → Srikalahasti → Tirupati', '₹26,500', 'https://taxi-in-tirupati.com/uploads/81-south-india-temple-tour.png'],
  ['Best 5 Day Tirupati Arunachalam Mahabalipuram Tour Package', '5 Days', 'Tirupati → Tirumala → Kanipakam → Vellore → Arunachalam → Mahabalipuram → Kanchipuram → Tiruttani → Tirupati → Srikalahasti → Tirupati', '₹22,000', 'https://taxi-in-tirupati.com/uploads/82-tirupati-arunachalam-mahabalipuram-5-days.jpg'],
  ['7 Days Divine Tamil Nadu Temple Tour from Tirupati', '7 Days', 'Tirupati → Vellore → Arunachalam → Srirangam → Madurai → Trivandrum → Kanyakumari → Rameswaram → Kumbakonam → Chidambaram → Kanchipuram → Tirupati', '₹51,000', 'https://taxi-in-tirupati.com/uploads/83-tamil-nadu-temple-tour-7-days.png']
];
