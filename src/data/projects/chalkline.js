import logo from "../../assets/projects/chalkline/logo.png";
import hero from "../../assets/projects/chalkline/hero.jpg";
import hero2 from "../../assets/projects/chalkline/hero2.jpg";
import camera from "../../assets/projects/chalkline/camera.jpg";
import map from "../../assets/projects/chalkline/map.jpg";
import filmToPlay from "../../assets/projects/chalkline/film-to-play.jpg";
import play053 from "../../assets/projects/chalkline/play-053.jpg";
import tracked138 from "../../assets/projects/chalkline/tracked-138.mp4";
import tracked138Poster from "../../assets/projects/chalkline/tracked-138-poster.jpg";
import tracked053 from "../../assets/projects/chalkline/tracked-053.mp4";
import tracked053Poster from "../../assets/projects/chalkline/tracked-053-poster.jpg";

export default {
  id: "chalkline",
  title: "Chalkline",
  // The carousel: a short line under the name, and the colour its page opens on.
  line: "Computer vision that turns football film into a top-down play map",
  page: "#0b1210",
  // Its page: the headline under the hero, and the handwritten note in it.
  headline: "Football film in, the coach's whiteboard out.",
  aside: "measured, not demoed",
  group: "products",
  color: "#F5B841",
  logo,
  logoFit: "contain",
  logoBg: "#0b1210",
  award: "Computer vision",
  oneLiner: "A computer vision pipeline that watches football game film, works out where the camera is pointing, finds all 22 players, and redraws each play as a top-down map with the formation and run or pass tagged. A research prototype, scored honestly against a full game.",
  status: "Research prototype",
  started: "Dec 2026",
  platforms: ["api"],
  role: "Builder",
  period: "Dec 2026",
  links: { live: "", repo: "https://github.com/nwittig42/chalkline", appStore: "", chromeStore: "" },
  parts: [],
  outcomes: {
    metrics: [
      { label: "Shots in the full test game", value: "152" },
      { label: "Run or pass called right", value: "76%" },
      { label: "Real plays mapped end to end", value: "18%" },
    ],
    summary: "Run on one full high school game from a single press-box camera, start to finish from one command. Run or pass was right on 13 of the 17 plays I could judge. Only 9 of 49 real plays came out mapped, and formation names were right on 1 of 20, so I stopped here and wrote down why instead of polishing a demo. I checked the answers by eye myself, not a coach.",
  },
  details: {
    problem: "Coaches spend most of their week watching film and tagging every play by hand: formation, run or pass, who lined up where. The film is one shaky camera in a press box. Nothing in the picture says where on the field anything is, and the players are a pile of 22 small figures.",
    how: "The film is cut into shots. For each one, the pipeline finds the painted yard lines and hash marks and solves for where the camera is pointing, so any pixel can be placed on the field in yards. A detector finds the players, a tracker follows them, and jersey colour splits the teams. From the positions at the snap it names the formation, calls run or pass, and draws the play from above. It also reads the painted yard numbers to say which yard line the ball is on.",
    decisions: [
      "Score it against a hand-checked answer key on a whole game, not on the three clips where it looks best",
      "Test each guess about the field against what a real camera could see, and reject the map when a bench full of players lands inside the sideline",
      "Say \"could not read this play\" when the field or the snap was not found, instead of guessing a name",
      "The limit is position accuracy, not naming rules: a yard of error is enough to turn a slot receiver into a tight end",
    ],
    stack: ["Python", "OpenCV", "YOLO11 (Ultralytics)", "NumPy", "scikit-learn", "EasyOCR", "PySceneDetect", "Matplotlib", "pytest"],
  },
  gallery: [
    { type: "video", src: tracked138, poster: tracked138Poster, animateCover: true, caption: "Real tracking output on game film: every ring is a player the system found and placed on the field, coloured by team. It also rings some of the bench, which is one of the errors. Film: a public high school game from YouTube" },
    { type: "image", src: filmToPlay, alt: "A frame of film beside the play diagram drawn from it", caption: "The same play, traced out: the tool named it Gun Trips Right, called it a pass and drew the routes it saw (bubble, slant, drag). This is the one formation name that matched the film", fit: "contain" },
    { type: "video", src: tracked053, poster: tracked053Poster, caption: "A second play with the tracking drawn on" },
    { type: "image", src: play053, alt: "The play diagram for the second clip", caption: "The diagram for the second clip. The routes are tangled near the line, which is what a yard or two of position error looks like", fit: "contain" },
    { type: "image", src: hero, alt: "A play as the camera saw it and the same play from above", caption: "One play, twice: the field and players as the camera saw them, and the same moment redrawn from above with two and a half seconds of movement", fit: "contain" },
    { type: "image", src: map, alt: "Top-down play map", caption: "The top-down map: each ring is a tracked player at the snap, the dashed line is the line of scrimmage", fit: "contain" },
    { type: "image", src: camera, alt: "The field model in the camera's view", caption: "The field model laid back into the camera's view. Getting this grid to sit on the painted lines is the hard part", fit: "contain" },
    { type: "image", src: hero2, alt: "A second play", caption: "A second play from the same game", fit: "contain" },
  ],
};
