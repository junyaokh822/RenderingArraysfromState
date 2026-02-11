import "./Score.css";

function Score({ score }) {
  return (
    <div className="score">
      <p>
        Date: {score.date} | Score: {score.score}
      </p>
    </div>
  );
}

export default Score;
