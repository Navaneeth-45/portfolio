import {
    FaJava,
    FaPython,
    FaReact,
    FaNodeJs,
    FaAws,
    FaDocker,
    FaGitAlt,
    FaHtml5,
    FaCss3Alt,
  } from "react-icons/fa";
  
  import {
    SiSpringboot,
    SiTypescript,
    SiJavascript,
    SiAngular,
    SiPostgresql,
    SiMysql,
    SiMongodb,
    SiRedis,
    SiApachekafka,
    SiKubernetes,
    SiJenkins,
    SiPostman,
    SiSwagger,
    SiJira,
  } from "react-icons/si";
  
  const skills = [
    {
      title: "Programming Languages",
      items: [
        { name: "Java", icon: <FaJava /> },
        { name: "Python", icon: <FaPython /> },
        { name: "JavaScript", icon: <SiJavascript /> },
        { name: "TypeScript", icon: <SiTypescript /> },
      ],
    },
  
    {
      title: "Frontend Development",
      items: [
        { name: "React", icon: <FaReact /> },
        { name: "Angular", icon: <SiAngular /> },
        { name: "HTML5", icon: <FaHtml5 /> },
        { name: "CSS3", icon: <FaCss3Alt /> },
      ],
    },
  
    {
      title: "Backend Development",
      items: [
        { name: "Spring Boot", icon: <SiSpringboot /> },
        { name: "Node.js", icon: <FaNodeJs /> },
        { name: "REST APIs", icon: <SiSwagger /> },
        { name: "JWT Security", icon: <SiSwagger /> },
      ],
    },
  
    {
      title: "Databases & Messaging",
      items: [
        { name: "PostgreSQL", icon: <SiPostgresql /> },
        { name: "MySQL", icon: <SiMysql /> },
        { name: "MongoDB", icon: <SiMongodb /> },
        { name: "Redis", icon: <SiRedis /> },
        { name: "Kafka", icon: <SiApachekafka /> },
      ],
    },
  
    {
      title: "Cloud & DevOps",
      items: [
        { name: "AWS", icon: <FaAws /> },
        { name: "Docker", icon: <FaDocker /> },
        { name: "Kubernetes", icon: <SiKubernetes /> },
        { name: "Jenkins", icon: <SiJenkins /> },
        { name: "Git", icon: <FaGitAlt /> },
      ],
    },
  
    {
      title: "Testing & Tools",
      items: [
        { name: "Postman", icon: <SiPostman /> },
        { name: "Swagger", icon: <SiSwagger /> },
        { name: "Jira", icon: <SiJira /> },
        { name: "Git", icon: <FaGitAlt /> },
      ],
    },
  ];
  
  export default function Skills() {
    return (
      <section id="skills">
        <h2>Skills</h2>
  
        <div className="skills-grid">
          {skills.map((category) => (
            <div className="skill-card" key={category.title}>
              <h3>{category.title}</h3>
  
              <div className="skill-list">
                {category.items.map((skill) => (
                  <div className="skill-pill" key={skill.name}>
                    <span className="skill-icon">{skill.icon}</span>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }