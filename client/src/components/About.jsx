import { Link } from "react-router-dom";

const AboutDivs = () => {
  const cardStyle = {
    flex: '1 1 300px',
    margin: '8px',
    padding: '16px',
    border: '1px solid #ccc',
    background: "linear-gradient(#e9edc9 10%, #e9edc9 10%, #8ecae6 80%, #8ecae6 50%)",
    borderRadius: '8px',
    textAlign: 'center',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.2s',
    objectFit: "contain",
  };

  const imgStyle = {
    width: '160px',
    height: '160px',
    borderRadius: '50%',
    marginBottom: '10px',
    objectFit: "cover"
  };

  const buttonStyle = (bgColor) => ({
    padding: '8px 16px',
    backgroundColor: bgColor,
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    transition: 'background-color 0.3s'
  });

  const aboutTextStyle = {
    padding: '16px',
    maxWidth: '1000px',
    fontSize: '0.95rem',
    lineHeight: '1.6',
    color: '#333',
    margin: '0 auto'
  };

  const aboutHeadingStyle = {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    marginBottom: '16px',
    textAlign: 'center',
    color: '#222'
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '20px', color: '#333' }}>Our Team</h1>

      <div style={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        flexWrap: 'wrap',
        width: '100%',
        maxWidth: '1200px'
      }}>
        <div style={cardStyle}>
          <img src="/sam3.jpeg" alt="First" style={imgStyle} />
          <h2 style={{ fontSize: '1rem', color: 'red' }}>Founder(BiteBox)</h2>
          <h1 style={{ fontSize: '1.2rem' }}>Sanjeevan Kumar</h1>
          {/* <p>3rd Year</p>
          <p>Currently Pursuing B.Tech from YMCA Faridabad</p> */}
          <a href="https://linktr.ee/sanjeevan_kr" target="_blank" rel="noopener noreferrer">
            <button style={buttonStyle("green")}>Connect With Me</button>
          </a>
        </div>

        <div style={cardStyle}>
          <img src="https://i.postimg.cc/qvfbf46K/IMG-20241020-WA0000.jpg" alt="Second" style={imgStyle} />
          <h2 style={{ fontSize: '1rem', color: 'red' }}>Co-Founder(BiteBox)</h2>
          <h1 style={{ fontSize: '1.2rem' }}>Tushar Bhadana</h1>
          {/* <p>3rd Year</p>
          <p>Currently Pursuing B.Tech from YMCA Faridabad</p> */}
          <a href="https://tusharbhadana-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer">
            <button style={buttonStyle("blue")}>Connect With Me</button>
          </a>
        </div>
      </div>

      {/* About BiteBox Section */}
      <div style={aboutTextStyle}>
        <h2 style={aboutHeadingStyle}>About BiteBox</h2>

        {/* BiteBox Logo */}
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <img 
            src="/trophy.jpeg" // <-- Replace with actual logo path or URL
            alt="BiteBox Logo"
            style={{ width: '300px', height: '300px', objectFit: 'contain' }}
          />
        </div>

        <p>
          BiteBox is more than just a food delivery platform — it’s a journey that began in our 2nd year of college.
          As students, we encountered the struggles faced by students and working individuals when it came to affordable,
          hygienic, and customizable meals. Traditional tiffin services often offered repetitive menus and lacked
          personalization, leading to dull eating experiences.
        </p>
        <p>
          That’s where BiteBox comes in — a platform that delivers freshly made, pocket-friendly, and personalized meals
          right to your doorstep, tailored to individual taste and needs.
        </p>
        <p>
          This journey wouldn’t have been possible without the tremendous support and mentorship of <strong>Ms. Yojana Ma’am</strong>
          and <strong>Ms. Shilpi Ma’am</strong>. Their constant guidance, belief in our vision, and encouragement helped us
          shape BiteBox into reality. They were the driving force who pushed us to turn this idea into a real-world solution.
        </p>
        <p>
          BiteBox proudly achieved <strong>1st place in the Idethon competition</strong> — a platform that celebrates innovation
          and entrepreneurship among students. This accomplishment reflects our commitment and the real-world potential
          BiteBox holds.
        </p>
        <div style={{ marginTop: '8px', paddingLeft: '20px' }}>
          <p>At BiteBox, our goal is to transform everyday meals with:</p>
          <ul>
            <li>Delicious, freshly cooked food options</li>
            <li>Complete customization according to your cravings</li>
            <li>Timely delivery at your convenience</li>
            <li>Exciting combos, exclusive student deals, and amazing offers</li>
          </ul>
        </div>
        <p>
          BiteBox is a blend of passion, purpose, and mentorship — and every bite reflects that journey.
        </p>
        <p style={{ fontWeight: 'bold', marginTop: '10px' }}>
          Try BiteBox once — you’ll do it twice!
        </p>
        <p style={{ marginTop: '20px', color: '#000', fontStyle: 'italic', textAlign: 'center' }}>
          Proudly built and managed by the BiteBox team — where passion meets purpose, and food meets technology.
        </p>
      </div>
    </div>
  );
};

export default AboutDivs;
