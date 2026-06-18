export default function Projects() {
    return (
      <section id="projects">
        <h2>Projects</h2>
  
        <div className="card">
          <h3>Ride Sharing Application</h3>
          <p className="tech">
            Java • Spring Boot • Gradle • WebSocket • JWT • Redis • Kafka • MySQL
          </p>
  
          <ul>
            <li>
              Developed a full-stack ride-sharing platform with 5 Spring Boot
              microservices for booking, authentication, driver tracking, ride
              management, and user workflows.
            </li>
  
            <li>
              Integrated JWT authentication, Kafka messaging, MySQL persistence,
              and REST APIs to support secure and scalable service communication.
            </li>
  
            <li>
              Built real-time ride tracking using WebSockets and optimized nearby
              driver search using Redis geospatial queries and sorted sets.
            </li>
  
            <li>
              Enabled live booking updates, driver location tracking, and
              high-performance search functionality for improved user experience.
            </li>
          </ul>
        </div>
  
        <div className="card">
          <h3>Remote Code Execution Engine</h3>
          <p className="tech">
            TypeScript • Node.js • Express.js • Fastify • Redis • MongoDB • Docker
          </p>
  
          <ul>
            <li>
              Developed a scalable code execution platform supporting real-time
              code submissions, execution tracking, and instant feedback.
            </li>
  
            <li>
              Designed a microservices architecture using TypeScript, Node.js,
              Express, Fastify, and MongoDB.
            </li>
  
            <li>
              Implemented Redis Pub/Sub queues for asynchronous communication
              between distributed services.
            </li>
  
            <li>
              Secured multi-language code execution inside isolated Docker
              containers to prevent host system compromise.
            </li>
          </ul>
        </div>
  
        <div className="card">
          <h3>Hotel Management System</h3>
          <p className="tech">
            React.js • React Router • TanStack Query • PostgreSQL • AWS S3
          </p>
  
          <ul>
            <li>
              Developed a full-stack hotel management application for cabins,
              bookings, user management, and role-based workflows.
            </li>
  
            <li>
              Implemented authentication using access and refresh tokens with
              secure session handling.
            </li>
  
            <li>
              Built responsive dashboards displaying booking, sales, occupancy,
              and business performance metrics.
            </li>
  
            <li>
              Added dark mode, reusable styled components, notifications, and
              cross-device responsive UI for enhanced user experience.
            </li>
          </ul>
        </div>
      </section>
    );
  }