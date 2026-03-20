import "./Expertise.css";
import ServiceCard from "../../components/Card/ServiceCard";
import { services } from "../../data/services";

const Expertise = () => {
  return (
    <section className="expertise" id="expertise">
      <h2>My Expertise</h2>

      <div className="expertise-grid">
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            title={service.title}
            description={service.description}
            icon={service.icon}
          />
        ))}
      </div>
    </section>
  );
};

export default Expertise;
