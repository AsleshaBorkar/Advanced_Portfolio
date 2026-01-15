import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

import pyhton from '../assets/img/python-5.svg';
import jenkins from '../assets/img/jenkinsIcon.svg';
import Kubernetes from '../assets/img/KubernetesIcon.svg';
import Ancible from "../assets/img/AnsibleIcon.svg";
import github from '../assets/img/GithubIcon.svg';
import AWSIcon from "../assets/img/AWSicon.svg";
import GitIcon from "../assets/img/GitIcon.svg";
import LinuxIcon from "../assets/img/LinuxIcon.svg";
import Docker from "../assets/img/DockerIcon.svg";
import StckOverflow from "../assets/img/StackOverflow.svg";
import Nginx from "../assets/img/NginxIcon.svg";
import Apache from "../assets/img/ApacheIcon.svg";
import DynamoDB from "../assets/img/DynamoDBIcon.svg";

function Skills() {
    const responsive = {
        superLargeDesktop: {
            breakpoint: { max: 4000, min: 3000 },
            items: 5,
            slidesToSlide: 3, // Slides 3 items at a time
        },
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 3,
            slidesToSlide: 2, // Slides 2 items at a time
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 2,
            slidesToSlide: 1, // Slides 1 item at a time
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 1,
            slidesToSlide: 1, // Slides 1 item at a time
        },
    };

    return (
        <>
            <Container className='skill' id='skills'>
                <Row className='skill-box'>
                    <Col>
                        <div className="skill-bx">
                            <h2>Skills</h2>
                            <p>
                               Take a look at my skills .
                            </p>
                            <br />
                            <Carousel
                                className='skill-slider'
                                responsive={responsive}
                                infinite={true}
                                autoPlay={true}
                                autoPlaySpeed={2000} // 2 seconds
                                keyBoardControl={false} // Disable keyboard control for continuous slide
                                customTransition="transform 1s ease-in-out" // Smooth transition
                                transitionDuration={1000} // 1 second transition
                                containerClass="carousel-container"
                                removeArrowOnDeviceType={["tablet", "mobile"]} // Remove arrows on tablet and mobile
                                showDots={false} // Remove navigation dots
                                draggable={false} // Disable dragging
                                swipeable={false} // Disable swiping
                            >
                                
                                
                                <div className="item">
                                    <img src={pyhton} alt="Python Logo" />
                                    <h5>Python</h5>
                                </div>
                                <div className="item">
                                    <img src={jenkins} alt="Next.js Logo" />
                                    <h5>Jenkins</h5>
                                </div>
                                <div className="item">
                                    <img src={Kubernetes} alt="Next.js Logo" />
                                    <h5>Kubernetes</h5>
                                </div>
                                <div className="item">
                                    <img src={Ancible} alt="Next.js Logo" />
                                    <h5>Ansible</h5>
                                </div>
                                <div className="item">
                                    <img src={github} alt="Next.js Logo" />
                                    <h5>Github</h5>
                                </div>
                                <div className="item">
                                <img src={GitIcon} alt="Next.js Logo" />
                                    <h5>Git</h5>
                                </div>
                                <div className="item">
                                    <img src={AWSIcon} alt="Next.js Logo" />
                                    <h5>AWS</h5>
                                </div>
                                <div className="item">
                                    <img src={LinuxIcon} alt="Next.js Logo" />
                                    <h5>Linux</h5>
                                </div>
                                <div className="item">
                                    <img src={Docker} alt="Next.js Logo" />
                                    <h5>Docker</h5>
                                </div>
                                <div className="item">
                                    <img src={StckOverflow} alt="Next.js Logo" />
                                    <h5>Stack Overflow</h5>
                                </div>
                                <div className="item">
                                    <img src={Apache} alt="Next.js Logo" />
                                    <h5>Apache</h5>
                                </div>
                                <div className="item">
                                    <img src={Nginx} alt="Next.js Logo" />
                                    <h5>Nginx</h5>
                                </div>
                                <div className="item">
                                    <img src={DynamoDB} alt="Next.js Logo" />
                                    <h5>DynamoDB</h5>
                                </div>
                            </Carousel>
                        </div>
                    </Col>
                </Row>
            </Container>
        </>
    );
}

export default Skills;
