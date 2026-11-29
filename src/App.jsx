import "./App.css";
import {useEffect, useState} from "react";
import data from "./data/data.js";
import {FaQuoteRight} from "react-icons/fa";
import {FiChevronLeft, FiChevronRight} from "react-icons/fi";

function App() {

    const [people, setPeople] = useState(data);
    const [index, setIndex] = useState(1);

    const prevSlide = () => {
        if (index === 0) {
            setIndex(people.length - 1);
        } else {
            setIndex(index - 1);
        }
    };

    const nextSlide = () => {
        if (index === people.length - 1) {
            setIndex(0);
        } else {
            setIndex(index + 1);
        }
    };

    useEffect(() => {
        let slider = setInterval(() => {
            index === 0 ? setIndex(people.length - 1) : setIndex(index - 1);
        }, 2000);
        return () => clearInterval(slider);
    }, [index]);


    return (
        <section className="section">
            <div className="title">
                <h2>
                    <span>/</span>reviews
                </h2>
            </div>
            <div className="section-center">
                {people.map((item, itemIndex) => {
                    const {id, image, name, title, quote} = item;

                    let position = "nextSlide";
                    if (itemIndex === index) {
                        position = "activeSlide";
                    }

                    if (itemIndex === index - 1 || (itemIndex === people.length - 1 && index === 0)) {
                        position = "lastSlide";
                    }

                    return (
                        <article key={id} className={position}>
                            IMAGE : <img src={image} alt={name} className="person-img" />
                            <h4>
                                {name}
                            </h4>
                            <p className="title">
                                {title}
                            </p>
                            <p className="text">
                                {quote}
                            </p>
                            <FaQuoteRight className="icon" />
                        </article>
                    )
                })}

                <button className="prev" onClick={prevSlide}>
                    <FiChevronLeft />
                </button>
                <button className="next" onClick={nextSlide}>
                    <FiChevronRight />
                </button>
            </div>
        </section>
    )
}

export default App
