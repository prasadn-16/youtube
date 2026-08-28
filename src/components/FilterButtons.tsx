import { useState } from "react";
import Button from "./Button";
// The list of categories you see on YouTube
const categories = [
  "All",
  "Gaming",
  "Music",
  "Live",
  "Mixes",
  "News",
  "Programming",
  "Podcasts",
  "Comedy",
  "Cooking",
  "Gadgets",
  "Recently uploaded",
  "New to you",
];

const FilterButtons = () => {
  // Keep track of which button is currently selected (Default to "All")
  const [active, setActive] = useState("All");

  return (
    <div className="flex overflow-x-auto gap-3 py-3 w-full no-scrollbar">
      {categories.map((category, index) => (
        <Button
          key={index}
          handler={setActive}
          currentActive={active}
          category={category}
        />
      ))}
    </div>
  );
};

export default FilterButtons;
