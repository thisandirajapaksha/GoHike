import { Link } from "react-router-dom";

import {
  MapPin,
  Clock,
  Mountain,
  ArrowRight
} from "lucide-react";

import { destinations } from "../data/destinations";

import "../App.css";

function Destinations() {

  const approvedDestinations = destinations.filter(
    (destination) => destination.status === "APPROVED"
  );

  return (
    <div className="destinations-page">

      {/* PAGE HERO */}

      <section className="destinations-hero">

        <div className="destinations-hero-content">

          <span>DISCOVER THE OUTDOORS</span>

          <h1>Explore Hiking Destinations</h1>

          <p>
            Discover beautiful hiking destinations across Sri Lanka
            and find your next outdoor adventure.
          </p>

        </div>

      </section>


      {/* DESTINATION LIST */}

      <section className="all-destinations section-padding">

        <div className="section-heading">

          <span className="section-label">
            FIND YOUR NEXT ADVENTURE
          </span>

          <h2>Explore Our Destinations</h2>

          <p>
            Explore amazing destinations and discover
            beautiful places in Sri Lanka.
          </p>

        </div>


        <div className="destination-grid">

          {approvedDestinations.map((place) => (

            <div className="destination-card" key={place.id}>

              <div className="destination-image">

                <img
                  src={place.image}
                  alt={place.name}
                />

                <span className="destination-tag">
                  {place.difficulty}
                </span>

              </div>


              <div className="destination-info">

                <div className="destination-location">

                  <MapPin size={15} />

                  {place.location}

                </div>


                <h3>{place.name}</h3>

                <p>{place.description}</p>


                <div className="destination-meta">

                  <span>
                    <Clock size={15} />
                    {place.duration}
                  </span>

                  <span>
                    <Mountain size={15} />
                    {place.difficulty}
                  </span>

                </div>


                <Link
                  to={`/destinations/${place.slug}`}
                  className="card-link"
                >

                  Explore Details

                  <ArrowRight size={17} />

                </Link>

              </div>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default Destinations;