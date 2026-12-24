import seoyun from "../../photo1.jpeg";
import jordan from "../../photo2.jpg";
import Emma from "../../photo3.avif";
import ananya from "../../photo4.jpeg";
const profiles = [
  {
    id: 1,
    name: "seoyun",
    role: "Frontend Lead",
    bio: "Passionate about creating responsive and user-friendly web applications.",
    profilephoto: seoyun,
    skills: ["React", "JavaScript", "Tailwind CSS", "HTML"]
  },
  {
    id: 2,
    name: "Jordan Lee",
    role: "Backend Developer",
    bio: "Enjoys designing efficient APIs and working with databases.",
    profilephoto: jordan,
    skills: ["Java", "Spring Boot", "MySQL", "REST API"]
  },
  {
    id: 3,
    name: "Emma Johnson",
    role: "Product Designer",
    bio: "Focused on transforming complex ideas into simple user experiences.",
    profilephoto: Emma,
    skills: ["Figma", "UI Design", "UX Research", "Prototyping"]
  },
  {
    id: 4,
    name: "ananya Smith",
    role: "UI Developer",
    bio: "",
    profilephoto: ananya,
    skills: ["HTML", "CSS", "React", "Accessibility"]
  },
  {
    id: 5,
    name: "Chris Evans",
    role: "Full Stack Developer",
    bio: "Loves building complete applications from frontend to backend.",
    profilephoto: "https://i.pravatar.cc/300?img=15",
    skills: ["React", "Node.js", "MongoDB", "Git"]
  },
  {
    id: 6,
    name: "Emma Davis",
    role: "Data Analyst",
    bio: "Enjoys discovering useful insights through data and mathematics.",
    profilephoto: "https://i.pravatar.cc/300?img=44",
    skills: ["Python", "SQL", "Excel", "Statistics"]
  }
];

export default profiles;