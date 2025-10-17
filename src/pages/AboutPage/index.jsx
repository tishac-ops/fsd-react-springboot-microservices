import Navbar from "../../components/Navbar";
const AboutPage = () => {
  return (
    <>
      <Navbar />
      <div className="jumbotron text-center">
        <div className="display-4">About Us</div>
        <div className="lead">This is a simple about us page</div>
      </div>
      <div className="container">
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

export default AboutPage;