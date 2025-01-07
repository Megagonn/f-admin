import ProgressBar from "react-bootstrap/ProgressBar";
// import "bootstrap/dist/css/bootstrap.min.css";
import './custom-bootstrap.scss';

const SegmentedProgressBar = ({
  totalRounds,
  roundsLeft,
  completedColor,
  leftColor,
}) => {
  const completedPercent = ((totalRounds - roundsLeft) / totalRounds) * 100;
  const leftPercent = (roundsLeft / totalRounds) * 100;

  return (
    <ProgressBar style={{ height: "0.5rem" }}>
      <ProgressBar
        now={completedPercent}
        key="completed"
        style={{ backgroundColor: completedColor }}
      />
      <ProgressBar
        now={leftPercent}
        key="left"
        style={{ backgroundColor: leftColor }}
      />
    </ProgressBar>
  );
};

export default SegmentedProgressBar;