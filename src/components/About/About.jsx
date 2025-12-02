import React from "react";
import "../../styles/About.css";
import Binance from "../../assets/About/binance.png";
import Coinbase from "../../assets/About/coinbase.png";
import Gate from "../../assets/About/gate.png";
import Hotbit from "../../assets/About/hotbit.png";
import Gecko from "../../assets/About/gecko.png";
import MemeCoin from "../../assets/About/meme_coin.png";
import Loopers from "../../assets/About/Loopers.png";
import Gmgn from "../../assets/About/gmgn.png";
import Axiom from "../../assets/About/axiom.png";
import Pumpfun from "../../assets/About/pumpfun.png";

function About() {
  return (
    <div className="aboutus_section" id="about">
      <h1 className="goldman_regular">Trade $PIKASANTA On</h1>
      <div className="partners">
        {/* <div className="inner"> */}
        <img loading="lazy" src={Axiom} alt="okok" />
        <img
          loading="lazy"
          style={{ padding: "1rem", marginBottom: "2px", marginLeft: "10px" }}
          src={Gmgn}
          alt="okok"
        />
        <img loading="lazy" src={Pumpfun} alt="okok" />
        {/* </div> */}
      </div>

      <div className="gradient_blue"></div>
      <div className="whatisuranus ">
        <h1 className="goldman_regular">What is Pikasanta?</h1>
        <div className="text_coin">
          <p>
            $PIKASANTA is a holiday-themed meme coin inspired by everyone’s
            favorite electric hero — now wearing a Santa hat. It’s not about
            complicated utilities or fake promises. $PIKASANTA is about fun,
            community, and vibes — powered by nostalgia, memes, and Christmas
            energy. Built for degens who love charts, chaos, and a little
            holiday magic, $PIKASANTA turns every red candle into a reason to
            laugh… and every green candle into a celebration. No roadmaps
            written by imagination. No fake hype. Just a festive meme coin and a
            community enjoying the ride.
          </p>
          <img
            src={MemeCoin}
            loading="lazy"
            className="memecoin"
            alt="MemeCoin"
          />
          <img src={Loopers} loading="lazy" alt="" className="loopers" />
        </div>
      </div>
    </div>
  );
}

export default About;
