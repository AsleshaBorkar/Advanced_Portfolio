import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useState, useEffect } from 'react';
import React from 'react';
import navIcon1 from '../assets/img/nav-icon1.svg';
import navIcon2 from '../assets/img/github-mark-white.svg';
import navIcon3 from '../assets/img/nav-icon3.svg';
import navIcon4 from '../assets/img/nav-icon4.svg';
import 'bootstrap/dist/css/bootstrap.min.css';

function NavBar() {
    const [activeLink, setActiveLink] = useState('home');
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            const navbarHeight = 80; // Adjust based on your navbar height
            const elementPosition = element.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: elementPosition,
                behavior: 'smooth'
            });
            
            setActiveLink(sectionId);
        }
    };

    return (
        <>
            <Navbar className={scrolled ? "scrolled" : ""}>
                <Container className='nav-container'>
                    
                    <Nav className="me-auto">
                        <Nav.Link
                            href="#home"
                            className={activeLink === "home" ? "active navbar-link" : "navbar-link"}
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection('home');
                            }}>
                            Home
                        </Nav.Link>
                        <Nav.Link
                            href="#skills"
                            className={activeLink === "skills" ? "active navbar-link" : "navbar-link"}
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection('skills');
                            }}>
                            Skills
                        </Nav.Link>
                        <Nav.Link
                            href="#projects"
                            className={activeLink === "projects" ? "active navbar-link" : "navbar-link"}
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection('project');
                            }}>
                            Projects
                        </Nav.Link>
                        <Nav.Link
                            href="#contacts"
                            className={activeLink === "contacts" ? "active navbar-link" : "navbar-link"}
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection('connect');
                            }}>
                            Contacts
                        </Nav.Link>
                    </Nav>
                    
                    <span className="navbar-text d-none d-lg-flex">
                        <div className="social-icon">
                            <a href="https://www.linkedin.com/in/aslesha-borkar-9929b7234/">
                                <img src={navIcon1} alt="LinkedIn" />
                            </a>
                            <a href="https://github.com/AsleshaBorkar">
                                <img src={navIcon2} alt="GitHub" />
                            </a>
                            <a href="https://www.instagram.com/aslesha_borkar/">
                                <img src={navIcon3} alt="Instagram" />
                            </a>
                            <a href="https://medium.com/@asleshaborkar">
                                <img src={navIcon4} alt="Medium" />
                            </a>
                        </div>
                        <button 
                            className="vvd"
                            onClick={() => scrollToSection('connect')}
                        >
                            <span>Let's connect</span>
                        </button>
                    </span>
                </Container>
            </Navbar>
        </>
    );
}

export default NavBar;