export const ButtonRow = () => {
  return (
    <div className="linkGroup">
      <a className="btn today" href="http://localhost:5173/quiz">
        Todays Quiz
      </a>
      <a className="btn older" href="http://localhost:5173/archive">
        Previous Quizzes
      </a>
    </div>
  );
};
