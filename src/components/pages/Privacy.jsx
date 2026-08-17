import Back from "../common/Back"

const Privacy = () => {
  return (
    <div className="privacy-page">
      <Back/>
      <div className="privacy-bg-text">PRIVACY</div>

      <div className="privacy-content">
        <p className="privacy-small">YOUR PRIVACY MATTERS</p>

        <h1>
          Privacy <span>Policy</span>
        </h1>

        <p className="privacy-intro">
          We respect your privacy and believe you should know how your
          information is handled while using our movie platform.
        </p>

        <div className="privacy-card">
          <div className="privacy-section">
            <h2>01. Information We Collect</h2>
            <p>
              We may collect basic information that you provide while using our
              website, such as your name and email address.
            </p>
          </div>

          <div className="privacy-section">
            <h2>02. How We Use Information</h2>
            <p>
              Your information may be used to improve the experience,
              communicate with you, and provide the features available on this
              website.
            </p>
          </div>

          <div className="privacy-section">
            <h2>03. Data Protection</h2>
            <p>
              We take reasonable steps to protect the information provided
              through our platform and avoid unnecessary data collection.
            </p>
          </div>

          <div className="privacy-section">
            <h2>04. Third Party Services</h2>
            <p>
              Movie information displayed on this website may come from external
              APIs or services. Their own privacy policies may apply when their
              services are used.
            </p>
          </div>

          <div className="privacy-section">
            <h2>05. Changes To This Policy</h2>
            <p>
              This privacy policy may be updated from time to time as the
              website and its features evolve.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
