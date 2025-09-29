// import React from "react";
// import { useNavigate } from "react-router-dom";

// const Navigation = () => {
//   const navigate = useNavigate();

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h1>Barber Shop App 💈</h1>
//       <button onClick={() => navigate("/register")} style={{ margin: "10px" }}>
//         Regjistrohu si Klient
//       </button>
//       <button onClick={() => navigate("/login")} style={{ margin: "10px" }}>
//         Kyçu si Klient
//       </button>
//       <button onClick={() => navigate("/berberilogin")} style={{ margin: "10px" }}>
//         Kyçu si Berber
//       </button>
//     </div>
//   );
// };

// export default Navigation;
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Navigation = () => {
  const navigate = useNavigate();

  // Reset i body: heq imazhin e vjetër dhe margin-in default
  useEffect(() => {
    const prevMargin = document.body.style.margin;
    const prevBgImg = document.body.style.backgroundImage;
    const prevBg = document.body.style.background;

    document.body.style.margin = "0";
    document.body.style.backgroundImage = "none";
    document.body.style.background = "transparent"; // ose "#fff"

    return () => {
      document.body.style.margin = prevMargin;
      document.body.style.backgroundImage = prevBgImg;
      document.body.style.background = prevBg;
    };
  }, []);

  const containerStyle = {
    textAlign: "center",
    background: "rgba(255, 255, 255, 0.6)",
    padding: "50px",
    borderRadius: "20px",
    boxShadow: "0px 8px 25px rgba(0, 0, 0, 0.3)",
    backdropFilter: "blur(5px)",
    maxWidth: "480px",
    width: "90%",
    margin: "0 auto",
  };

  const titleStyle = {
    fontSize: "2.5rem",
    marginBottom: "10px",
    letterSpacing: "2px",
    fontWeight: "800",
    color: "#222",
  };

  const emojiStyle = { fontSize: "28px", marginBottom: "20px" };

  const buttonStyle = {
    padding: "12px 25px",
    border: "none",
    borderRadius: "12px",
    fontSize: "1rem",
    cursor: "pointer",
    fontWeight: 700,
    transition: "all 0.25s ease",
    background: "linear-gradient(135deg, #3a86ff, #a8dadc)",
    color: "#0f172a",
    margin: "10px 0",
    width: "100%",
  };

  const pageStyle = {
    position: "fixed",       // mbulon gjithë viewport-in
    inset: 0,                // top/right/bottom/left: 0
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background:
      "linear-gradient(135deg, #3647e1ff, #ffffff, #d92525ff)", // kaltër e lehtë → bardhë → kuq i lehtë
    fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
  };

  const onHover = (e) =>
    (e.currentTarget.style.boxShadow = "0 8px 20px rgba(58,134,255,0.35)");
  const onLeave = (e) => (e.currentTarget.style.boxShadow = "none");

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <h1 style={titleStyle}>Barber Shop App</h1>
        <div style={emojiStyle}></div>

        <button
          onClick={() => navigate("/register")}
          style={buttonStyle}
          onMouseOver={onHover}
          onMouseOut={onLeave}
        >
          Regjistrohu si Klient
        </button>

        <button
          onClick={() => navigate("/login")}
          style={buttonStyle}
          onMouseOver={onHover}
          onMouseOut={onLeave}
        >
          Kyçu si Klient
        </button>

        <button
          onClick={() => navigate("/berberilogin")}
          style={buttonStyle}
          onMouseOver={onHover}
          onMouseOut={onLeave}
        >
          Kyçu si Berber
        </button>
      </div>
    </div>
  );
};

export default Navigation;
