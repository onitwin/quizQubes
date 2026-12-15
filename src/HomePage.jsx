import { TitleBar } from "./TitleBar";
import { ButtonRow } from "./ButtonRow";
export const HomePage = () => {
  return (
    <div className="homepageWrapper">
      <TitleBar />
      <h2>Daily Tile-Flipping Quiz!</h2>
      <ButtonRow />
    </div>
  );
};
