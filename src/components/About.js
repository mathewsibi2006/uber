const About = () => {
  return (
    <div style={styles.container}>
      <h1>ℹ️ About Uber</h1>
      <p>
        Uber is a technology platform that connects riders with drivers
        through a mobile application.
      </p>

      <p>
        Founded in 2009, Uber operates in multiple countries and cities
        around the world.
      </p>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "20px"
  }
};

export default About;
