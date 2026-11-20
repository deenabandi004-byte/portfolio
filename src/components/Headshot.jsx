import headshotImg from "../assets/headshot.png";

// The photo, in colour, cropped to fill whatever box it is given.
export default function Headshot({ className, style = {}, position = "50% 18%" }) {
  return (
    <img
      src={headshotImg}
      alt="Nicholas Wittig"
      className={className}
      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: position, display: "block", ...style }}
    />
  );
}
