import { useSelector } from "react-redux";
import { type RootState } from "../stores/store";
import { Link } from "react-router-dom";
const Sidebar = () => {
  const flag = useSelector((store: RootState) => store.app.isSideBarOpen);
  if (!flag) return null;
  return (
    <aside className="hidden md:block w-48 lg:w-64 shrink-0 h-screen overflow-y-auto">
      {/* 2. The main navigation landmark */}
      <nav aria-label="Main Navigation">
        {/* Section 1: Core Navigation */}
        <ul className="py-3">
          <li>
            <Link
              to="/"
              className="flex items-center p-3 hover:bg-gray-100 rounded-lg mx-2"
              aria-current="page"
            >
              {/* Home SVG here */}
              <span className="ml-4 font-medium">Home</span>
            </Link>
          </li>
          <li>
            <a
              href="/shorts"
              className="flex items-center p-3 hover:bg-gray-100 rounded-lg mx-2"
            >
              {/* Shorts SVG here */}
              <span className="ml-4 font-medium">Shorts</span>
            </a>
          </li>
          <li>
            <a
              href="/subscriptions"
              className="flex items-center p-3 hover:bg-gray-100 rounded-lg mx-2"
            >
              {/* Subscriptions SVG here */}
              <span className="ml-4 font-medium">Subscriptions</span>
            </a>
          </li>
        </ul>

        {/* 3. Thematic break between sections */}
        <hr className="my-2 border-gray-200" />

        {/* Section 2: User Library grouped by a heading */}
        <section aria-labelledby="library-heading">
          {/* A hidden or styled heading to label this specific group */}
          <h2
            id="library-heading"
            className="px-5 py-2 text-sm font-bold text-gray-600"
          >
            You {/* YouTube usually has a small chevron icon here */}
          </h2>

          <ul className="py-2">
            <li>
              <a
                href="/history"
                className="flex items-center p-3 hover:bg-gray-100 rounded-lg mx-2"
              >
                {/* History SVG here */}
                <span className="ml-4 font-medium">History</span>
              </a>
            </li>
            <li>
              <a
                href="/playlists"
                className="flex items-center p-3 hover:bg-gray-100 rounded-lg mx-2"
              >
                {/* Playlists SVG here */}
                <span className="ml-4 font-medium">Playlists</span>
              </a>
            </li>
          </ul>
        </section>
      </nav>
    </aside>
  );
};

export default Sidebar;
