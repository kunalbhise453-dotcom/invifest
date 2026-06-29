// =============================================================
//  ✏️  ITHE TUMCHI MAHITI BHARA  (Fill in your details here)
//  Edit the values below to personalize your invitation.
// =============================================================

export const weddingData = {
  groom: { name: "Rahul", surname: "Sharma", marathi: "राहुल शर्मा" },
  bride: { name: "Priya", surname: "Patil", marathi: "प्रिया पाटील" },

  // Date in YYYY-MM-DD format
  weddingDate: "2026-12-14",
  weddingTime: "सकाळी ११:०० वाजता | 11:00 AM",

  venue: {
    name: "Mangal Karyalay",
    marathi: "मंगल कार्यालय, शिवाजीनगर, पुणे",
    address: "123, Shivaji Nagar, Pune - 411005",
    mapLink: "https://maps.google.com/?q=Shivaji+Nagar+Pune",
  },

  groomFamily: {
    father: "श्री. सुरेश शर्मा",
    mother: "सौ. सुनिता शर्मा",
    grandfather: "कै. रामचंद्र शर्मा",
  },
  brideFamily: {
    father: "श्री. दिनेश पाटील",
    mother: "सौ. मीना पाटील",
    grandfather: "कै. विठ्ठल पाटील",
  },

  // Your WhatsApp number without +91
  whatsappNumber: "9876543210",

  // Replace these with your own photo links (e.g. from imgbb.com)
  photos: [
    { src: "/gallery/gallery-1.png", caption: "साखरपुडा | Engagement" },
    { src: "/gallery/gallery-2.png", caption: "मेहंदी | Mehndi" },
    { src: "/gallery/gallery-3.png", caption: "हळद | Haldi" },
    { src: "/gallery/gallery-4.png", caption: "संगीत | Sangeet" },
    { src: "/gallery/gallery-5.png", caption: "मंडप | Mandap" },
    { src: "/gallery/gallery-6.png", caption: "आशीर्वाद | Blessings" },
  ],
}

export type WeddingData = typeof weddingData
