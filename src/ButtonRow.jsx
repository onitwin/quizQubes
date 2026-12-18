export const ButtonRow = () => {
  return (
    <div className="linkGroup">
      <a className="btn today" href="/quiz">
        Todays Quiz
      </a>
      <a className="btn older" href="/archive">
        Previous Quizzes
      </a>
    </div>
  );
};
