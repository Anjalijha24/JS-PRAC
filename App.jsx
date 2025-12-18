import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>Anjali Jha</h1>
      <p>Bhiwandi, Maharashtra</p>
      <p>Email: anjalijha2000001@gmail.com</p>
      <p>Contact: 8355963886</p>

      <h2>Introduction</h2>
      <p>
        I am a Java Developer with experience in backend and basic frontend
        development. I have worked on academic and AI-based projects using Java,
        databases, and web technologies. I am interested in building simple,
        efficient, and user-friendly applications.
      </p>

      <h2>Technical Skills</h2>
      <p>
        Java, JavaScript, SQL, Spring Boot, Hibernate, JDBC, MySQL,
        HTML, CSS, Bootstrap, GitHub
      </p>

      <h2>Projects</h2>
      <p>
        <b>Next Word Predictor</b><br />
        An AI-based Java application that predicts the next word using NLP
        techniques and supports speech recognition.
      </p>

      <p>
        <b>Travel and Tourism Management System</b><br />
        A web application developed using Java, Hibernate, MySQL, JSP, HTML, and
        CSS to manage travel and booking information.
      </p>

      <h2>Education</h2>
      <p>
        Bachelor of Engineering in Information Technology<br />
        Sant Gadge Baba Amravati University<br />
        2021 - 2024
      </p>

      <p>
        Diploma in Information Technology<br />
        MSBTE Board<br />
        2018 - 2021
      </p>

      <p>
        Secondary School Certificate<br />
        Maharashtra State Board<br />
        2017
      </p>
    </div>
  )
}

export default App
