
import React, { useState, useEffect } from "react";
import ContactForm from "./Sections/ContactForm.jsx";
import {
    MapPin, Phone, Mail, Clock
} from "lucide-react";
import PageHero, { Eyebrow } from "../components/PageHero.jsx";
import COntactImage from "../../images/Header images/closeup-office-wired-telephone.jpg"
import "../css/contactUs.css";


export default function ContactPage() {

    const [enquery, setEnquery] = useState({

        userName: "",
        userEmail: "",
        userNotes: "",
    });

    const [contactInfo] = useState({
        address: "90 Thabo Mbeki Dr, Mokopane, Limpopo, 0601",
        phone: "+27 12 345 6789",
        email: "info@zowa.co.za",
        weekdays: "Mon - Fri: 08:00 - 17:00",
    });

    return (
        <>
            <PageHero
                eyebrow="Contact us"
                title={<>Have a project<br />in mind?</>}
                description="Tell us what you’re working on. We’ll bring the right people to the table and find a way forward together."
                image={COntactImage}
            />
            <section className="contact-section page-width contact-page-section">
                <div className="contact-copy">
                    <Eyebrow>START A CONVERSATION</Eyebrow>
                    <h2>Our Contact Information</h2>
                    <div className="contact-information">

                        <div className="contact-item">
                            <h3><MapPin className="contact-item-icon" aria-hidden="true" />Our Office</h3>
                            <p>{contactInfo.address}</p>
                        </div>

                        <div className="contact-item">
                            <h3><Phone className="contact-item-icon" aria-hidden="true" />Phone</h3>
                            <p>{contactInfo.phone}</p>
                        </div>

                        <div className="contact-item">
                            <h3><Mail className="contact-item-icon" aria-hidden="true" />Email</h3>
                            <p>{contactInfo.email}</p>
                        </div>

                        <div className="contact-item">
                            <h3><Clock className="contact-item-icon" aria-hidden="true" />Business Hours</h3>
                            <p>{contactInfo.weekdays}</p>
                        </div>

                        <div className="contact-message">
                            <h3>Let's Build Together</h3>
                            <p>
                                Partner with ZOWA for reliable and
                                professional civil engineering solutions.
                            </p>
                        </div>

                    </div>
                </div>
                <ContactForm />
            </section>
        </>
    );
}