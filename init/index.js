require("dotenv").config();
const mongoose = require("mongoose");

const Listing = require("../models/listing");
const Review = require("../models/review");
const Booking = require("../models/booking");
const User = require("../models/user");

// -------------------- DB CONNECT --------------------
async function connectDB() {
  try {
    await mongoose.connect(process.env.ATLASDB_URL);
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  }
}

// -------------------- DATA --------------------
const categories = [
  "Trending",
  "Rooms",
  "Iconic Cities",
  "Mountains",
  "Camping",
  "Farms",
  "Castles",
  "Arctic",
  "Domes",
  "Boats",
];

// 🔥 REAL UNSPLASH IMAGES (DIRECT LINKS)
const categoryImages = {
  Trending: [
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768502327/valeriia-bugaiova-_pPHgeHz1uk-unsplash_tz1lbt.jpg", // modern hotel lobby
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768502326/fernando-alvarez-rodriguez-M7GddPqJowg-unsplash_kfxved.jpg", // luxury hotel interior
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768502323/christian-lambert-vmIWr0NnpCQ-unsplash_yczz9p.jpg", // hotel room with view
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768502322/runnyrem-LfqmND-hym8-unsplash_bceve0.jpg", // cozy room
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768502318/francesca-saraco-_dS27XGgRyQ-unsplash_xzhiru.jpg", // stylish hotel
  ],

  Rooms: [
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768582132/visualsofdana-T5pL6ciEn-I-unsplash_zeh9mt.jpg", // bedroom
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768582118/vojtech-bruzek-Yrxr3bsPdS0-unsplash_sowdag.jpg", // modern room
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768582115/sasha-kaunas-67-sOi7mVIk-unsplash_vo60hv.jpg", // king size bed
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768582095/maheen-muhammed-rXshAn5b3Uk-unsplash_ltmvnb.jpg", // suite
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768581995/sreesanth-p-NHVI1dkl6WU-unsplash_kzpo3o.jpg", // hotel interior
  ],

  "Iconic Cities": [
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768502717/bundo-kim-nR7aa-T4Xuw-unsplash_jdvhh4.jpg", // city skyline
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768502714/trung-h-ng-ECts3YN5oek-unsplash_oxl23d.jpg", // urban hotel
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768502709/isaac-mugwe-1p5IcyMrAU4-unsplash_dxhxor.jpg", // city lights
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768502708/shalev-cohen-m2TbrzIyrks-unsplash_oc1tpz.jpg", // city view from hotel
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768502697/nabo-ghosh-Q_bYdAjO8Kw-unsplash_laps6g.jpg", // downtown hotel
  ],

  Mountains: [
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768497298/datingscout-JTUmzXLoqHQ-unsplash_sqxlmx.jpg", // mountain lodge
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768497294/elimende-inagella-h1cjajmECUU-unsplash_ewksvg.jpg", // cabin in mountains
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768497285/carlos-machado-TmRckxjJoP8-unsplash_mgu51g.jpg", // mountain hotel
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768496914/Rentigo/ttdwouffkto9of6sxpvk.jpg", // cozy lodge
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768495937/Rentigo/birjbyucjzfdevia5obf.jpg", // chalet view
  ],

  Camping: [
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768503338/anna-ana-2mT_gGyl9EY-unsplash_bijrho.jpg", // tent camping
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768503335/ravi-palwe-HjZO9_a46N4-unsplash_f1buus.jpg", // forest campsite
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768503329/tam-koppelaar-Opube7ZtX2Q-unsplash_p1ikls.jpg", // glamping tent
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768503326/parker-hilton-VtGLcivTXtk-unsplash_bnxoin.jpg", // camping with fire
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768503314/dwi-aryasa-PNHrdkS6pcM-unsplash_nzppz7.jpg", // mountain camp
  ],

  Farms: [
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768503656/aweek-jiang-VyYSgE2fIHE-unsplash_nrgh0x.jpg", // farmhouse stay
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768503656/ameya-khanzode-j0l3WLmZf2o-unsplash_evjwrh.jpg", // farm lodging
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768503653/alan-bowman-JjWAzn4T38U-unsplash_py4xey.jpg", // rural retreat
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768503650/roger-starnes-sr-_6VR1MfzxlA-unsplash_avg7jd.jpg", // farm inn
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768503648/roger-starnes-sr-5UBzOn2LznA-unsplash_u4j0xx.jpg", // barn-style hotel
  ],

  Castles: [
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768503962/brian-trepto-fU_QC0Up3cA-unsplash_ieqtoj.jpg", // castle hotel
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768503937/kateryna-t-FA97uIXWCnI-unsplash_i75p8w.jpg", // medieval stay
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768503938/cj-sI_toJO85gY-unsplash_sozzaa.jpg", // historic castle
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768503938/cj-CLlHcXEAShM-unsplash_bdugw2.jpg", // luxury castle
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768503929/giorgos-barazoglou-gIHRePZ_Vsw-unsplash_wcum4w.jpg", // castle interior
  ],

  Arctic: [
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768504411/janice-kwong-z6ZtJyetvEI-unsplash_dd7odr.jpg", // snow lodge
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768504397/aubrey-antles-LAg51lQtJlU-unsplash_ofa9wy.jpg", // icy hotel
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768504395/alex_rainer-_C8dOEbnSPo-unsplash_nc5eld.jpg", // snow cabin
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768504364/jon-garrison-AYaHylv7dQ4-unsplash_utq5ux.jpg", // ice hotel
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768504340/saman-adibfar-FUCthapjjBs-unsplash_rnje5l.jpg", // snowy mountains
  ],

  Domes: [
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768504803/mario-ame-uVHN17dO1kk-unsplash_njfm7i.jpg", // dome hotel
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768504803/tommaso-ubezio-KJ8Pw6jc3s8-unsplash_mhfd54.jpg", // modern dome
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768504799/yusuf-evli-fEzu3xP3Wb0-unsplash_zan3ql.jpg", // geodesic dome
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768504786/mike-yukhtenko-MDzJF3o8Ajk-unsplash_mbked7.jpg", // unique stay
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768504768/derek-braithwaite-66-_ZmtfXHY-unsplash_zwwzpq.jpg", // dome interior
  ],

  Boats: [
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768505082/nico-smit-ivfGgTsubJc-unsplash_gjfvup.jpg", // houseboat
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768505075/aiden-craver-yIx040VATBw-unsplash_pbtnxc.jpg", // floating hotel
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768505068/aoi-zzEOXbUcz3c-unsplash_mcnawb.jpg", // river stay
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768505068/wayne-yao-nwK_i2czMg4-unsplash_af1kc0.jpg", // boat lodging
    "https://res.cloudinary.com/djqhdja3b/image/upload/v1768505065/andrew-hall-H-_m-u-X5YY-unsplash_bagkr0.jpg", // scenic boat stay
  ],
};



// 🏨 GOOD HOTEL NAME PARTS
const hotelPrefixes = [
  "The Royal",
  "Grand",
  "Elite",
  "The Imperial",
  "Luxury",
  "The Regal",
  "Golden",
  "Azure",
  "Emerald",
  "Platinum",
];

const hotelSuffixes = [
  "Residency",
  "Retreat",
  "Palace",
  "Suites",
  "Heights",
  "Haven",
  "Inn",
  "Resort",
  "Lodge",
  "Estate",
];

const cities = [
  { name: "Mumbai", lat: 19.076, lng: 72.8777 },
  { name: "Delhi", lat: 28.7041, lng: 77.1025 },
  { name: "Jaipur", lat: 26.9124, lng: 75.7873 },
  { name: "Manali", lat: 32.2432, lng: 77.1892 },
  { name: "Goa", lat: 15.2993, lng: 74.124 },
  { name: "Udaipur", lat: 24.5854, lng: 73.7125 },
  { name: "Shimla", lat: 31.1048, lng: 77.1734 },
];

// -------------------- HELPERS --------------------
const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randomPrice = () => Math.floor(Math.random() * 13000) + 3000;
const randomFutureDate = (daysAhead = 30) => {
  const date = new Date();
  date.setDate(date.getDate() + Math.floor(Math.random() * daysAhead));
  return date;
};

const getPublicIdFromUrl = (url) => {
  const parts = url.split("/");
  const uploadIndex = parts.findIndex((part) => part === "upload");
  let publicId = parts.slice(uploadIndex + 1).join("/");
  publicId = publicId.replace(/^v\d+\//, "").replace(/\.[^/.]+$/, "");
  return publicId;
};


// -------------------- SEED --------------------
async function seedDB() {
  await Listing.deleteMany({});
  await Review.deleteMany({});
  await Booking.deleteMany({});

  const owner = await User.findOne({ role: "hotel-owner" });
  const guest = await User.findOne({ role: "guest" });

  if (!owner || !guest) {
    console.error("❌ Required users not found");
    process.exit(1);
  }

  for (let category of categories) {
    for (let i = 0; i < 5; i++) {
      const city = randomItem(cities);
      const title = `${randomItem(hotelPrefixes)} ${randomItem(
        hotelSuffixes
      )}, ${city.name}`;
      const imageUrl = categoryImages[category][i];
      const publicId = getPublicIdFromUrl(imageUrl);
      const listing = await Listing.create({
        title,
        description: `Experience a luxurious stay at ${title} with premium amenities, elegant interiors, and exceptional hospitality.`,
        image: {
          filename: publicId,
          url: categoryImages[category][i],
        },
        price: randomPrice(),
        location: city.name,
        country: "India",
        coordinates: {
          latitude: city.lat,
          longitude: city.lng,
        },
        category,
        owner: owner._id,
      });

      const review1 = await Review.create({
        comment: "Excellent service and beautiful property!",
        rating: 5,
        author: guest._id,
      });

      const review2 = await Review.create({
        comment: "Comfortable stay, highly recommended.",
        rating: 4,
        author: guest._id,
      });

      listing.reviews.push(review1._id, review2._id);
      await listing.save();

      /* ---------------- BOOKINGS (4 PER LISTING) ---------------- */
      /* ---------------- BOOKINGS (4 PER LISTING) ---------------- */
      for (let b = 0; b < 2; b++) {
        const checkIn = randomFutureDate(60);
        const checkOut = new Date(checkIn);
        checkOut.setDate(checkIn.getDate() + Math.floor(Math.random() * 5) + 1);

        const nights = Math.max(
          1,
          Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24))
        );

        await Booking.create({
          listing: listing._id,
          user: guest._id,
          checkIn,
          checkOut,
          totalPrice: listing.price * nights,
          status: randomItem(["confirmed", "pending", "cancelled"]),
        });
      }
    }
  }

  console.log("✅ REAL IMAGES + PROFESSIONAL HOTEL TITLES SEEDED");
}

// -------------------- RUN --------------------
(async () => {
  await connectDB();
  await seedDB();
  mongoose.connection.close();
})();
