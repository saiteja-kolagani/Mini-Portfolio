import {Container, Row, Col} from 'react-bootstrap'
import {AiFillGithub} from 'react-icons/ai'
import {FaLinkedinIn, FaYoutube} from 'react-icons/fa'
import {BsTwitter} from 'react-icons/bs'

function Footer() {
  let date = new Date()
  let year = date.getFullYear()
  return (
    <Container fluid className="footer">
      <Row>
        <Col md="4" className="footer-copywright">
          <h3>Designed and Developed by Sahithi Nagaraju</h3>
        </Col>
        <Col md="4" className="footer-copywright">
          <h3>Copyright © {year} Sahithi N</h3>
        </Col>
        <Col md="4" className="footer-body">
          <ul className="footer-icons">
            <li className="social-icons">
              <a
                href="/"
                style={{color: 'white'}}
                target="_blank"
                rel="noopener noreferrer"
              >
                <AiFillGithub />
              </a>
            </li>
            {/* <li className="social-icons">
              <a
                href="/"
                style={{color: 'white'}}
                target="_blank"
                rel="noopener noreferrer"
              >
                <BsTwitter />
              </a>
            </li> */}
            <li className="social-icons">
              <a
                href="/"
                style={{color: 'white'}}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedinIn />
              </a>
            </li>
            {/* <li className="social-icons">
              <a
                href="/"
                target="_blank"
                style={{color: 'white'}}
                rel="noopener noreferrer"
              >
                <FaYoutube />
              </a>
            </li> */}
          </ul>
        </Col>
      </Row>
    </Container>
  )
}

export default Footer
