const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let learningData = {
  user: {
    name: "Abhijit",
    fullName: "ABHIJIT VILAS WANKHADE",
    organization: "Vishwakarma Institute of Technology",
    initials: "A"
  },
  inProgress: [],
  saved: [],
  completed: [
    {
      id: "ibm-fullstack",
      title: "IBM Full Stack Software Developer",
      badge: "Credit",
      provider: "IBM",
      offeredBy: "Vishwakarma Institute of Technology",
      logoType: "ibm",
      totalCourses: 15,
      courses: [
        "Introduction to Software Engineering",
        "Introduction to Cloud Computing",
        "Introduction to HTML, CSS, & JavaScript",
        "Getting Started with Git and GitHub",
        "Developing Front-End Apps with React",
        "Developing Back-End Apps with Node.js and Express",
        "Python for Data Science & AI: Hands-On Development",
        "Build & Deploy AI Applications with Python & Flask",
        "Django Application Development with SQL and Databases",
        "Introduction to Containers w/ Docker, Kubernetes & OpenShift",
        "Application Development using Microservices and Serverless",
        "Full Stack Application Development Capstone Project",
        "Full Stack Software Developer Assessment",
        "Generative AI: Elevate your Software Development Career",
        "Software Developer Career Guide and Interview Preparation"
      ].map((title, idx) => ({
        id: `ibm-c-${idx + 1}`,
        number: idx + 1,
        title,
        status: "Complete"
      }))
    },
    {
      id: "iese-management",
      title: "Foundations of Management",
      badge: "Credit",
      provider: "IESE Business School",
      offeredBy: "Vishwakarma Institute of Technology",
      logoType: "iese",
      totalCourses: 5,
      courses: [
        "Accounting: Principles of Financial Accounting",
        "Finance for Managers",
        "Marketing: Customer Needs and Wants",
        "Organizational Behavior: How to Manage People",
        "Analysis of Business Problems"
      ].map((title, idx) => ({
        id: `iese-c-${idx + 1}`,
        number: idx + 1,
        title,
        status: "Complete"
      }))
    }
  ],
  certificates: [
    {
      id: "cert-ibm-fullstack",
      category: "Professional Certificate",
      title: "IBM Full Stack Software Developer",
      issuer: "IBM",
      completedDate: "October 2026",
      exactDate: "Oct 29, 2026",
      courseCount: "15 Courses",
      pdfUrl: "/ibm-full-stack-software-developers.pdf",
      thumbnailUrl: "/ibm-full-stack-thumbnail.jpg",
      verifyUrl: "https://coursera.org/verify/professional-cert/IBM-FULLSTACK-2026",
      description:
        "The earner of this Professional Certificate has completed 15 courses on various Application Development and Cloud technologies and is now equipped with the skills and know how to undertake challenges of Developing Cloud Native Applications.",
      signatory: "Antonio Cangiano",
      signatoryRole: "Director, IBM Skills Network"
    },
    {
      id: "cert-iese-management",
      category: "Specialization",
      title: "Foundations of Management Specialization",
      issuer: "IESE Business School",
      completedDate: "December 2026",
      exactDate: "Dec 4, 2026",
      courseCount: "5 Courses",
      pdfUrl: "/management main certificate.pdf",
      verifyUrl: "https://coursera.org/verify/specialization/IESE-MGMT-2026",
      description:
        "The Foundations of Management specialization's goal is to open a window to the world for management for people with either very basic or no prior business knowledge.",
      signatory: "Jordi Canals",
      signatoryRole: "Professor of Strategic Management, IESE Business School"
    }
  ],
  stats: {
    month: "December 2026",
    activeDay: 9,
    completedGoalDay: 4,
    dailyGoalsCompleted: 1,
    itemsCompleted: 7,
    minutesLearned: 50
  }
};

app.get('/api/learning', (req, res) => {
  res.json(learningData);
});

app.post('/api/linkedin/share', (req, res) => {
  const { title, issuer } = req.body;
  res.json({
    success: true,
    message: `Prepared LinkedIn credential payload for "${title}" issued by ${issuer}.`
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
