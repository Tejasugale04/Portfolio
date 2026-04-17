// Rule-based chatbot Q&A — update these with your real details
const chatbotData = [
  {
    keywords: ["hi", "hello", "hey", "greetings"],
    response: "Hey there! 👋 I'm Tejas's portfolio bot. Ask me anything about Tejas — skills, projects, experience, or how to get in touch!",
  },
  {
    keywords: ["name", "who are you", "introduce"],
    response: "I'm a chatbot for Tejas's portfolio. Tejas is a passionate developer who loves building web applications.",
  },
  {
    keywords: ["skill", "skills", "tech", "technologies", "stack"],
    response: "Tejas is skilled in: React, Node.js, Express, MongoDB, JavaScript, HTML, CSS, Tailwind CSS, Git, and more. Always learning new things!",
  },
  {
    keywords: ["project", "projects", "work", "portfolio"],
    response: "Tejas has worked on several projects including web apps, APIs, and full-stack applications. Check the Projects section for details!",
  },
  {
    keywords: ["experience", "job", "career"],
    response: "Tejas is building experience in full-stack web development with the MERN stack. Visit the About section for more details!",
  },
  {
    keywords: ["education", "study", "college", "university", "degree"],
    response: "Tejas is currently pursuing studies in technology. More details are in the About section!",
  },
  {
    keywords: ["contact", "reach", "email", "hire", "connect"],
    response: "You can reach Tejas through the Contact page on this site. Fill out the form and Tejas will get back to you!",
  },
  {
    keywords: ["github", "code", "repository", "repo"],
    response: "Check out Tejas's GitHub for open-source projects and code samples. Link is in the footer!",
  },
  {
    keywords: ["linkedin", "social", "network"],
    response: "Connect with Tejas on LinkedIn! The link is available in the footer of this site.",
  },
  {
    keywords: ["hobby", "hobbies", "interest", "interests", "fun"],
    response: "Besides coding, Tejas enjoys exploring new technologies and building side projects!",
  },
  {
    keywords: ["bye", "goodbye", "see you", "thanks", "thank you"],
    response: "Thanks for visiting! Feel free to reach out through the Contact page. Have a great day! 😊",
  },
];

// Default response when no keyword matches
const defaultResponse =
  "I'm not sure about that. Try asking about Tejas's skills, projects, experience, or how to get in contact!";

module.exports = { chatbotData, defaultResponse };
