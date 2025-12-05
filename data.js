// Sample data; availability updates are stored in localStorage keyed by doctor id
window.DocData = {
  doctors: [
    {
      id: "d1",
      name: "Dr. Hemant G R",
      specialty: "General Phhysician and Cardiology",
      qualifications: "MBBS, MD (Cardiology))",
      clinic: "Mandya Institute of Medical Sciences",
      address: "3RD CROSS, Guthal Rd, MARUTHI NAGAR, Mandya, Karnataka 571401",
      city: "Mandya",
      phone: "+91 98765 43210",
      email: "grkarna@gmail.com",
      hours: "Mon–Sat: 10:00–18:00",
      lat: 12.52743, lon: 76.90079,
      photo: "d1.png.jpg",
      availability: "Available"
    },
    {
      id: "d2",
      name: "Dr. R N JADHAV ",
      specialty: "Pediatric",
      qualifications: "MBBS, MD (Pediatric)",
      clinic: "Jadhav children Hospital",
      address: "Near Lecturers colony",
      city: "Bhalki",
      phone: "+91 99876 54321",
      email: "rnjadhav@gmail.com",
      hours: "Mon–Fri: 11:00–19:00",
      lat: 18.04838, lon: 77.21510,
      photo: "d2.webp",
    
      availability: "Busy"
    },
    {
      id: "d3",
      name: "Dr. Nidhi Kapoor",
      specialty: "Dermatologist",
      qualifications: "MBBS, MD(Dermatology)",
      clinic: "kapoor's clinic",
      address: "22 Indiranagar, Bengaluru 560038",
      city: "Bengaluru",
      phone: "+91 97654 32109",
      email: "nidhi.kapoor@example.com",
      hours: "Mon–Sat: 09:30–17:30",
      lat: 12.971, lon: 77.641,
      photo: "d3.avif",
      availability: "Offline"
    },
    {
    id: "d4",
      name: "Dr. Vishal Chavan",
      specialty: "General Phhysician and Cardiology",
      qualifications: "MBBS, MD (Cardiology))",
      clinic: "Osmania General hospital",
      address: "15-5-104, Begum Bazar, Afzal Gunj, Hyderabad, Telangana 500012",
      city: "Hyderabad",
      phone: "+91 98765 43210",
      email: "vishalchavan@gmail.com",
      hours: "Mon–Sat: 10:00–18:00",
      lat: 17.37445, lon: 78.47457,
      photo: "d4.png.jpg",
      availability: "Available"
    }
  ]
};