export default function Hero() {
    return (
      <section className="hero">
        <div className="hero-content">
          <h1>Navaneeth Rajarapu</h1>

          <img
  src="/navs.jpeg"
  alt="Navaneeth"
  className="profile"
/>
  
          <h3>Software Developer | Full Stack Engineer</h3>
  
          <p>
            Building scalable applications using Java,
            Spring Boot, React, AWS and Kafka.
          </p>
  
          <div className="hero-buttons">
          <a
  //href="/Navaneeth_Resume FS.pdf"
  download
  className="btn"
>
  Download Resume
</a>
  
            <a
              href="https://github.com/Navaneeth-45"
              className="btn-secondary"
              target="_blank"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    );
  }