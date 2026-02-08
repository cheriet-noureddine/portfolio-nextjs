import Head from 'next/head';
import { useState } from 'react';

export default function Home() {
  const [showFullProject1, setShowFullProject1] = useState(false);
  const [showFullProject2, setShowFullProject2] = useState(false);

  return (
    <>
      <Head>
        <title>CHERIET Noureddine | AI Developer</title>
        <meta name="description" content="Portfolio of CHERIET Noureddine, AI Developer" />
      </Head>
      <div className="container">
        
        {/* Header / Hero */}
        <header className="hero">
          <img src="/profile.jpg" alt="Profile" className="profile-img" />
          <h1>CHERIET Noureddine</h1>
          <h2>AI Developer</h2>
          <p className="tagline">
            AI developer transforming ideas into unique intelligent solutions.
          </p>
        </header>

        {/* Skills */}
        <section className="skills">
          <h2>Skills</h2>
          <div className="skills-list">
            {[
              'AI','Deep Learning','Machine Learning','Computer Vision','NLP','Neural Networks',
              'PyTorch','TensorFlow/Keras','Python','Leadership','Teamwork','Communication','Social Skills'
            ].map(skill => (
              <span key={skill} className="badge">{skill}</span>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="experience">
          <h2>Experience & Recognition</h2>
          <div className="experience-list">
            {[
              {src:"/nasa.jpg", text:"NASA Space Apps 2025 – GALACTIC LOCAL JUDGE"},
              {src:"/conference.png", text:"Speaker at IGEE AI Conference, April 2025"},
              {src:"/mentorship.jpg", text:"Mentorship programs: DevUP, KHOTWA TOUR, Huawei / CSCClub & DataBounty"},
              {src:"/instructor.jpg", text:"Instructor in private companies for AI/ML"}
            ].map((exp, i) => (
              <div key={i} className="experience-item">
                <img src={exp.src} alt={exp.text} className="exp-img" 
                     onClick={() => {
                       const modal = document.getElementById("exp-modal");
                       const modalImg = document.getElementById("exp-modal-img");
                       modal.style.display = "flex";
                       modalImg.src = exp.src;
                     }} />
                <p>{exp.text}</p>
              </div>
            ))}
          </div>

          {/* Modal */}
          <div id="exp-modal" className="exp-modal" onClick={() => {
            document.getElementById("exp-modal").style.display = "none";
          }}>
            <img id="exp-modal-img" className="exp-modal-img" alt="Experience full view" />
          </div>
        </section>

        {/* Projects */}
        <section className="projects">
          <h2>Projects</h2>
          
          {/* Project 1 */}
          <div className="card" onClick={() => setShowFullProject1(!showFullProject1)}>
            <img src="/project1.jpg" alt="Multimodal Healthy Recipe Generation System" className="project-img" />
            <div className="card-content">
              <h3>Multimodal Healthy Recipe Generation System</h3>
              {!showFullProject1 ? (
                <p>
                  An intelligent multimodal AI system that crafts personalized, health‑conscious recipes 
                  from images, text, or audio. Click to explore the full design...
                </p>
              ) : (
                <div className="project-details">
                  <p><strong>Overview</strong><br />
                  A cutting‑edge AI platform that integrates vision, language, and speech to deliver personalized, nutritionally aligned recipes. The system demonstrates seamless orchestration across perception, structured representation, and controlled text generation.</p>

                  <p><strong>Core Innovations</strong><br />
                  • <em>Image‑Based Ingredient Analysis</em>: Vision models detect and quantify ingredients, producing structured data for downstream processing.<br />
                  • <em>Unified Text & Audio Pipeline</em>: Speech inputs are transcribed and normalized alongside textual lists for consistent handling.<br />
                  • <em>Recipe Generation with T5</em>: A fine‑tuned transformer generates coherent, step‑by‑step cooking instructions.<br />
                  • <em>Health‑Aware Personalization</em>: Recipes dynamically adapt to dietary goals such as low‑calorie, vegetarian, or high‑protein.</p>

                  <p><strong>Highlights</strong><br />
                  • Multimodal fusion of vision, speech, and text<br />
                  • Structured ingredient extraction for precision<br />
                  • Controlled recipe generation with transformers<br />
                  • Personalized outputs aligned with nutrition<br />
                  • Scalable architecture for future extensions</p>
                </div>
              )}
              <div className="tech-stack">
                <span className="badge">YOLO</span>
                <span className="badge">T5</span>
                <span className="badge">Audio Models</span>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="card" onClick={() => setShowFullProject2(!showFullProject2)}>
            <img src="/project2.jpg" alt="Therapist Assistant" className="project-img" />
            <div className="card-content">
              <h3>Therapist‑Assistant Multimodel </h3>
              {!showFullProject2 ? (
                <p>
                  A modular AI system that combines emotion detection with empathetic conversational response generation. 
                  Click to explore the full architecture...
                </p>
              ) : (
                <div className="project-details">
                  <p><strong>Overview</strong><br />
                  A production‑ready AI solution designed for digital mental‑health support. It integrates real‑time emotion detection with empathetic conversational response generation, emphasizing modularity, safety, and scalability.</p>

                  <p><strong>Core Innovations</strong><br />
                  • <em>Emotion Detection (BERT, PyTorch)</em>: Fine‑tuned on large‑scale emotional datasets, outputs structured metadata stored in JSON for analytics and auditing.<br />
                  • <em>Conversational Response Generation (LLM)</em>: Empathy‑focused dialogue model trained on curated datasets, delivering context‑aware, supportive interactions.<br />
                  • <em>Parallel Workflow</em>: Emotion classification and response generation run asynchronously, orchestrated for low latency and modular flexibility.</p>

                  <p><strong>Highlights</strong><br />
                  • Parallel multimodel inference for responsiveness<br />
                  • Structured emotional logging for traceability<br />
                  • Modular training and deployment pipelines<br />
                  • Extensible design for personalization and safety alerts<br />
                  • Integration with dashboards and session summaries</p>
                </div>
              )}
              <div className="tech-stack">
                <span className="badge">BERT</span>
                <span className="badge">LLM</span>
                <span className="badge">JSON Analytics</span>
                <span className="badge">PyTorch</span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="contact">
          <h2>Contact</h2>
          <div className="contact-buttons">
            <a href="mailto:ncheriet97@gmail.com" className="btn">Email</a>
            <a href="https://www.linkedin.com/in/c-noureddine-184968311/" target="_blank" rel="noopener noreferrer" className="btn">LinkedIn</a>
          </div>
        </section>
      </div>
    </>
  );
}
