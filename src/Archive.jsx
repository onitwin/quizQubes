import { useState, useEffect } from "react";
import { Link } from "react-router";
import { TitleBar } from "./TitleBar";
import { fetchAllQuestionSets } from "./helperFunctions/fetches";

export const Archive = () => {
  const [allQuestionSets, setAllQuestionSets] = useState(null);
  const todayDate = Date.now();

  useEffect(() => {
    (async () => {
      const result = await fetchAllQuestionSets();
      const filteredResult = result.filter(
        (q) => q.publicationDate <= todayDate,
      );
      console.log("FILTERED: ", filteredResult);
      setAllQuestionSets(filteredResult);
    })();
  }, []);

  return (
    <div className="archiveWrapper">
      <TitleBar />
      <h2 className="archiveText">Select a quiz from our archive</h2>
      {allQuestionSets === null ? (
        <p>Loading...</p>
      ) : (
        <ul className="linkList">
          {allQuestionSets.map((q) => (
            <li key={q.id}>
              <Link to={`/quiz/${q.publicationDate}`} className="linkBtn">
                {q.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
