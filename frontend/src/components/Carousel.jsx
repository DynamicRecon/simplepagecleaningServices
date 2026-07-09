import './css/carousel.css'
import {useState, useEffect} from 'react'

export default function Carousel({ onSlideChange }) {
    const [services, setServices] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [slideIndex, setSlideIndex] = useState(0);
   
    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await fetch("http://localhost:8080/cleaning/services");
                if(!response.ok) {
                    throw new Error(`HTTP Error: Cleaning services: ${response.status}`);
                }
                const result = await response.json();
                setServices(result);
            } catch(err) {
                console.error(`Error with fetching cleaning services: ${err}`);
                setError(err);
            } finally {
                setLoading(false);
            }
        }
        fetchServices();
    }, []);
   

    if(loading) {
        return <div>Loading Cleaning Services...</div>;
    }

    if(error) {
        return <div>There was an issue with loading the slides....</div>;
    }

     const nextSlide = () => {
        if (slideIndex < 1) {
            setSlideIndex(services.length - 1);
        } 
        else if (slideIndex > services.length - 1) {
            setSlideIndex(0);
       } else {
            setSlideIndex(prevSlideIndex => prevSlideIndex + 1);
       } 
       console.log("Next SlideIndex: ", slideIndex);
    }

     const prevSlide = () => {
       if (slideIndex < 1) {
            setSlideIndex(services.length - 1);
       } else if (slideIndex > services.length - 1) {
            setSlideIndex(0);
       } else {
            setSlideIndex(prevSlideIndex => prevSlideIndex - 1);
       }
        console.log("Prev SlideIndex: ", slideIndex);
    }

    return (<div className="w3-card w3-center"> 
                <div className="slideshow-container">
                {
                        <div className="fade" >
                            <div className="numbertext">{slideIndex} / {services.length}</div>
                                <img src={services[slideIndex].img_url} className="slideimg w3-image w3-round"/>
                                <div className="text">{services[slideIndex].title}</div>
                        </div> 
                }
                <a className="prev"  onClick={prevSlide}>&#10094;</a>
                <a className="next"  onClick={nextSlide}>&#10095;</a>
            </div>
        </div>);
}
