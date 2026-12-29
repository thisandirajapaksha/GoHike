import { useParams, Link } from "react-router-dom";

import {
  MapPin,
  Clock,
  Mountain,
  ArrowLeft,
  ShieldCheck,
  CalendarDays,
  CheckCircle
} from "lucide-react";

import { destinations } from "../data/destinations";

import "../App.css";

function DestinationDetails() {

  const { slug } = useParams();

  const destination = destinations.find(
    (place) =>
      place.slug === slug &&
      place.status === "APPROVED"
  );


  if (!destination) {

    return (

      <div className="not-found">

        <h2>Destination Not Found</h2>

        <p>
          Sorry, this hiking destination could not be found.
        </p>

        <Link to="/destinations" className="primary-btn">
          Back to Destinations
        </Link>

      </div>

    );

  }


  return (

    <div className="destination-details-page">

      {/* HERO IMAGE */}

      <section className="destination-details-hero">

        <img
          src={destination.image}
          alt={destination.name}
        />

        <div className="destination-details-overlay">

          <span>EXPLORE SRI LANKA</span>

          <h1>{destination.name}</h1>

          <p>
            <MapPin size={18} />

            {destination.location}
          </p>

        </div>

      </section>


      {/* DETAILS */}

      <section className="destination-details-content section-padding">

        <Link to="/destinations" className="back-link">

          <ArrowLeft size={18} />

          Back to Destinations

        </Link>


        <div className="details-grid">

          {/* MAIN INFORMATION */}

          <div className="details-main">

            <span className="section-label">
              ABOUT THIS DESTINATION
            </span>

            <h2>{destination.name}</h2>

            <p className="details-description">
              {destination.longDescription}
            </p>


            {/* HIGHLIGHTS */}

            <div className="details-section">

              <h3>Destination Highlights</h3>

              <ul>

                {destination.highlights.map((item, index) => (

                  <li key={index}>

                    <CheckCircle size={18} />

                    {item}

                  </li>

                ))}

              </ul>

            </div>


            {/* SAFETY */}

            <div className="details-section">

              <h3>
                <ShieldCheck size={22} />

                Hiking Safety Tips
              </h3>

              <ul>

                {destination.safetyTips.map((tip, index) => (

                  <li key={index}>
                    {tip}
                  </li>

                ))}

              </ul>

            </div>

          </div>


          {/* INFORMATION CARD */}

          <aside className="details-sidebar">

            <h3>Hiking Information</h3>


            <div className="detail-item">

              <MapPin />

              <div>
                <span>Location</span>
                <strong>{destination.location}</strong>
              </div>

            </div>


            <div className="detail-item">

              <Mountain />

              <div>
                <span>Difficulty Level</span>
                <strong>{destination.difficulty}</strong>
              </div>

            </div>


            <div className="detail-item">

              <Clock />

              <div>
                <span>Estimated Duration</span>
                <strong>{destination.duration}</strong>
              </div>

            </div>


            <div className="detail-item">

              <CalendarDays />

              <div>
                <span>Best Time</span>
                <strong>{destination.bestTime}</strong>
              </div>

            </div>


            <div className="detail-item">

              <Mountain />

              <div>
                <span>Distance</span>
                <strong>{destination.distance}</strong>
              </div>

            </div>

          </aside>

        </div>

      </section>

    </div>

  );

}

export default DestinationDetails;