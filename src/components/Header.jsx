import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';

function Header() {
    return (
        <div>
            <Navbar bg="primary" data-bs-theme="light">
                <Container>
                    <Nav.Link><Link to={"/"} className=' navbar-brand'><i class="fa-solid fa-hammer"></i><i class="fa-solid fa-hammer fa-flip-horizontal "></i> Garage</Link></Nav.Link>
                    <Nav className="me-auto">
                        <Nav.Link><Link to={"/"} className=' nav-link'>Home</Link></Nav.Link>
                        <Nav.Link><Link to={"/customer"} className=' nav-link'>Customer</Link></Nav.Link>
                        <Nav.Link><Link to={"/service"} className=' nav-link'>Service</Link></Nav.Link>
                    </Nav>
                </Container>
            </Navbar>
        </div>
    )
}

export default Header                                                                                                                