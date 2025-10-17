import Navbar from "../../components/Navbar";
const ContactPage = () => {
  return (
    <>
      <Navbar />
      <div className="jumbotron text-center">
        <div className="display-4">Contact Us</div>
        <div className="lead">We would love to hear from you! Please reach out with any questions or feedback.</div>
      </div>
      <div className="container">
        <h2>Get in Touch</h2>
        <section>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima
            similique corporis accusamus optio iure nihil nobis. Ullam totam ab
            eaque!
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat
            harum illo sit fuga ipsa rem ipsum debitis suscipit libero. Eveniet.
          </p>
        </section>
      </div>
    </>
  );
};

export default ContactPage;
