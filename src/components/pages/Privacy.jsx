import Back from "../common/Back";
import privacyData from "../../api/privacyData.json";

const Privacy = () => {
  return (
    <div className="privacy-page">
      <Back />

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
          {privacyData.map((item) => (
            <div className="privacy-section" key={item.id}>
              <h2>
                {String(item.id).padStart(2, "0")}. {item.title}
              </h2>

              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Privacy;
