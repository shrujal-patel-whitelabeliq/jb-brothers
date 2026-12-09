export const company = {
  name: "JB Brothers",
  tagline: "Food Processing Machinery",
  fullName: "JB Food Processing Machinery",
  established: 1945,
  description:
    "Established in 1945, JB Brothers is a leading manufacturer of food processing machinery based in Ahmedabad, Gujarat. With decades of engineering expertise, we design and manufacture precision-engineered steam sterilizers, dryers, blenders, and a comprehensive range of food processing equipment for industries worldwide.",
  shortDescription:
    "Precision-engineered food processing machinery and steam sterilization solutions since 1945.",
  about:
    "With over seven decades of manufacturing excellence, JB Brothers has established itself as a trusted name in food processing machinery. Our facility in Ahmedabad houses state-of-the-art manufacturing infrastructure, enabling us to deliver high-quality stainless steel equipment for sterilization, drying, mixing, and food processing applications.",
  facility: {
    totalLand: "38,000 sq ft",
    constructedArea: "18,500 sq ft",
    location: "Ahmedabad, Gujarat, India",
  },
  founders: [
    { name: "Mr. Ramanlal K. Panchal", role: "Founder" },
    { name: "Mr. Bharat R. Panchal", role: "Partner", qualification: "B.E. Electrical" },
    { name: "Mr. Atul R. Panchal", role: "Partner", qualification: "Diploma, Automobile Engineering" },
  ],
  contact: {
    address: "432-B, Opp. Sharda Estate, Nr. Anil Starch, Anil Road, Ahmedabad - 380 025, Gujarat, India",
    phone: ["+91 98250 09661", "+91 99099 23992"],
    landline: "+91 79 22200977",
    email: "j.b.brothers@hotmail.com",
    website: "https://www.steamsterilizer.in",
  },
  industries: [
    {
      name: "Food Industry",
      description: "Steam sterilization and processing solutions for spices, herbs, food grains, and prepared foods.",
      icon: "food",
    },
    {
      name: "Textile Industry",
      description: "Industrial machinery solutions for textile processing and manufacturing applications.",
      icon: "textile",
    },
    {
      name: "Fabrication",
      description: "Custom stainless steel fabrication for industrial and commercial equipment.",
      icon: "fabrication",
    },
    {
      name: "Chemical Vessels",
      description: "Specialized pressure vessels and processing equipment for chemical applications.",
      icon: "chemical",
    },
  ],
  strengths: [
    {
      title: "Engineering Heritage",
      description: "Established in 1945, bringing decades of manufacturing expertise to every machine we build.",
    },
    {
      title: "Precision Manufacturing",
      description: "State-of-the-art facility with 18,500 sq ft of constructed manufacturing area.",
    },
    {
      title: "Quality Assurance",
      description: "Total Quality Management programme with in-house testing laboratories and computer-aided machinery.",
    },
    {
      title: "Custom Solutions",
      description: "Machines engineered to meet specific client requirements across diverse industry applications.",
    },
  ],
} as const;
