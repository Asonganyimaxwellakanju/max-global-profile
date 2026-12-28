import { journeyChapters } from "@/data/journey";
import { Chapter } from "./chapter";
import { ChapterNav } from "./chapter-nav";
import { Ending } from "./ending";
import { Opening } from "./opening";

const navItems = journeyChapters.map(({ id, title, shortTitle }) => ({ id, title, shortTitle }));

export function Journey() {
  return (
    <>
      <Opening />
      {/* The navigation sticks for as long as this wrapper is on screen */}
      <div>
        <ChapterNav chapters={navItems} />
        <div className="overflow-x-clip">
          {journeyChapters.map((chapter, index) => (
            <Chapter
              key={chapter.id}
              chapter={chapter}
              number={index + 1}
              mirrored={index % 2 === 1}
            />
          ))}
        </div>
        <Ending />
      </div>
    </>
  );
}
