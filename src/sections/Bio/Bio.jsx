import "./Bio.css";
import bioImg from "../../assets/images/about/about.jpeg";

const Bio = () => {
  return (
    <section className="bio">
      <div className="bio-container">
        
        {/* IMAGE */}
        <div className="bio-image">
          <img src={bioImg} alt="Dolapo Aboaba" />
        </div>

        {/* TEXT */}
       <div className="bio-text">
       <h2>Meet Dolapo Aboaba</h2>
       <p className="bio-subtitle">The Mind Behind the Mission</p>

       <p>
         Dolapo Aboaba is a seasoned educator, school owner, and project
         manager with over 20 years of experience across basic, secondary,
         and tertiary education.
       </p>

       <a href="#about" className="read-more">
        Read more →
       </a>
</div>


      </div>
    </section>
  );
};

export default Bio;
