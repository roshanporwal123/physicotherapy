// const list = [
//   ["General Physician", "🩺"], ["Orthopedic Specialist", "🦴"],
//   ["Cardiologist", "❤️"], ["Neurologist", "🧠"], ["Dermatologist", "✨"],
//   ["Pediatrician", "🧸"], ["Gynecologist", "🌸"], ["ENT Specialist", "👂"],
//   ["Dentist", "🦷"], ["Ophthalmologist", "👁️"], ["Psychiatrist", "💬"],
//   ["Gastroenterologist", "🍃"], ["Urologist", "💧"],
//   ["Pulmonologist", "🫁"], ["Endocrinologist", "⚖️"],
// ];

// // Asli details milne par yahan edit karein
// export const doctors = list.map(([speciality, icon]) => {
//   const slug = speciality.toLowerCase().replaceAll(" ", "-");
//   return {
//     slug, speciality, icon,
//     name: "Doctor name (sample)",
//     qualification: "Qualification to be added",
//     experience: "Experience to be added",
//     availability: "Timings to be confirmed",
//     about: "Doctor profile will be added soon.",
//     photo: `/doctors/${slug}.jpg`,
//   };
// });
// DEMO DATA: live karne se pehle asli details se replace karein
const list = [
  ["General Physician", "🩺", "Aarav Sharma", "MBBS, MD (Medicine)", 10, "Mon–Sat, 10 AM – 1 PM"],
  ["Orthopedic Specialist", "🦴", "Rohan Mehta", "MBBS, MS (Orthopedics)", 12, "Mon, Wed, Fri, 11 AM – 2 PM"],
  ["Cardiologist", "❤️", "Neha Kapoor", "MBBS, MD, DM (Cardiology)", 14, "Tue, Thu, 5 PM – 8 PM"],
  ["Neurologist", "🧠", "Vikram Rao", "MBBS, MD, DM (Neurology)", 11, "Mon, Thu, 4 PM – 7 PM"],
  ["Dermatologist", "✨", "Priya Verma", "MBBS, MD (Dermatology)", 8, "Mon–Fri, 2 PM – 5 PM"],
  ["Pediatrician", "🧸", "Ananya Gupta", "MBBS, MD (Pediatrics)", 9, "Mon–Sat, 9 AM – 12 PM"],
  ["Gynecologist", "🌸", "Kavita Singh", "MBBS, MS (Obs. & Gynae)", 13, "Mon–Sat, 11 AM – 3 PM"],
  ["ENT Specialist", "👂", "Sahil Jain", "MBBS, MS (ENT)", 7, "Tue, Fri, 10 AM – 2 PM"],
  ["Dentist", "🦷", "Isha Malhotra", "BDS, MDS", 6, "Mon–Sat, 4 PM – 8 PM"],
  ["Ophthalmologist", "👁️", "Arjun Nair", "MBBS, MS (Ophthalmology)", 10, "Wed, Sat, 10 AM – 1 PM"],
  ["Psychiatrist", "💬", "Meera Iyer", "MBBS, MD (Psychiatry)", 9, "Mon, Wed, 5 PM – 8 PM"],
  ["Gastroenterologist", "🍃", "Karan Bhatia", "MBBS, MD, DM (Gastroenterology)", 12, "Tue, Sat, 12 PM – 3 PM"],
  ["Urologist", "💧", "Nikhil Saxena", "MBBS, MS, MCh (Urology)", 11, "Thu, Sat, 3 PM – 6 PM"],
  ["Pulmonologist", "🫁", "Ritu Chawla", "MBBS, MD (Pulmonary Medicine)", 8, "Mon, Fri, 10 AM – 1 PM"],
  ["Endocrinologist", "⚖️", "Amit Joshi", "MBBS, MD, DM (Endocrinology)", 10, "Wed, Fri, 4 PM – 7 PM"],
];

export const doctors = list.map(
  ([speciality, icon, name, qualification, years, availability]) => {
    const slug = speciality.toLowerCase().replaceAll(" ", "-");
    return {
      slug, speciality, icon, qualification, availability,
      name: `Dr. ${name} `,
      experience: `${years} years experience`,
      about: ` ${speciality} consultation at Prixxii. Please call to confirm timings.`,
      photo: `/doctors/${slug}.jpg`,
    };
  }
);