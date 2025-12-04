import Card from 'react-bootstrap/Card'
import {ImPointRight} from 'react-icons/im'

import '../positions.css'

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{textAlign: 'justify'}}>
            Hi Everyone, I am <span className="purple">Sahithi Nagaraju </span>
            from <span className="purple"> Tanuku, India.</span>
            <br />
            Enthusiastic and detail-oriented Full Stack Developer with hands-on
            experience in building responsive web applications using Java,
            Spring Boot, MySQL, React.js, HTML, CSS, and JavaScript. Proficient
            in developing RESTful APIs and front-end interfaces with a focus on
            clean, maintainable code. Strong problem-solving skills and a
            passion for learning emerging technologies.
            <br />
            I have completed my B.Tech in Electronics and Communication
            Engineering with a 7.47 CGPA score. My passion for Computer Science
            drives me to explore digitalization technologies.
            <br />
            <br />
            Apart from coding, I love engaging in other activities such as
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight style={{marginRight: '8px'}} /> Arts
            </li>
            <li className="about-activity">
              <ImPointRight style={{marginRight: '8px'}} /> Travelling
            </li>
          </ul>
        </blockquote>
      </Card.Body>
    </Card>
  )
}

export default AboutCard
