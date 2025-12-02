import MissionCoin from "../../assets/Mission/MissionCoin.png";
import "../../styles/Mission.css";

function Mission() {
  return (
    <div className="mission_section">
      <div className="whatisuranus ">
        <h1 className="goldman_regular">
          Our mission is simple: <br /> bring fun back into crypto.
        </h1>
        <div className="text_coin">
          <img
            src={MissionCoin}
            loading="lazy"
            className="memecoin"
            alt="MemeCoin"
          />
          <p>
            $PIKASANTA exists to turn charts into laughs, holders into a
            community, and every trade into part of the Christmas story. No fake
            promises. No complicated goals. Just memes, vibes, and an electric
            sleigh ride to the moon.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Mission;
