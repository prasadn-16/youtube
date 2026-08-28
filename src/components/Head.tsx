import { useDispatch } from "react-redux";
import Hamburger from "./Hamburger";
import YoutubeSvg from "./YoutubeSvg";
import { toggleBar } from "../stores/appSlice";
import { Link } from "react-router-dom";

const Head = () => {
  const dispatch = useDispatch();
  const toggleBarHandler = () => dispatch(toggleBar());
  return (
    <header className="flex justify-between items-center px-2 sm:px-4 py-2 bg-white gap-2 sm:gap-4">
      {/* LEFT: Added flex-shrink-0 so the logo doesn't get crushed */}
      <div className="flex items-center shrink-0 gap-2 sm:gap-4">
        <button
          onClick={toggleBarHandler}
          id="button"
          className="p-1 sm:p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <Hamburger />
        </button>
        {/* Optional: Hide the YoutubeSvg on extra-small screens using hidden sm:block if it's too wide */}
        <div className="cursor-pointer">
          <Link to="/">
            <YoutubeSvg />
          </Link>
        </div>
      </div>

      {/* CENTER: Added flex-1 to take remaining space */}
      <div className="flex-1 max-w-150 flex justify-center mx-2 sm:mx-0">
        <form
          action="/results"
          className="flex items-center w-full border border-gray-300 rounded-full overflow-hidden"
        >
          {/* 2. Added min-w-0 (Crucial fix! Stops inputs from breaking flexbox width limits) */}
          <input
            name="search_query"
            type="text"
            placeholder="Search"
            className="w-full px-3 sm:px-4 py-1 sm:py-2 outline-none text-gray-700 min-w-0 text-sm sm:text-base"
          />
          {/* Added flex-shrink-0 to the button so the icon doesn't warp */}
          <button
            aria-label="Search"
            title="Search"
            className="px-3 sm:px-5 py-1.5 sm:py-2 bg-gray-100 border-l border-gray-300 hover:bg-gray-200 transition-colors flex items-center justify-center shrink-0"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="20"
              viewBox="0 0 24 24"
              width="20"
              focusable="false"
              aria-hidden="true"
              className="text-gray-600 sm:w-6 sm:h-6"
            >
              <path
                fill="currentColor"
                d="M11 2a9 9 0 105.641 16.01.966.966 0 00.152.197l3.5 3.5a1 1 0 101.414-1.414l-3.5-3.5a1 1 0 00-.197-.153A8.96 8.96 0 0020 11a9 9 0 00-9-9Zm0 2a7 7 0 110 14 7 7 0 010-14Z"
              ></path>
            </svg>
          </button>
        </form>
      </div>

      {/* RIGHT: Added flex-shrink-0 */}
      <div className="flex items-center shrink-0">
        <img
          id="img"
          draggable="false"
          className="rounded-full cursor-pointer hover:ring-2 hover:ring-gray-200 w-7 h-7 sm:w-8 sm:h-8"
          alt="Avatar image"
          src="https://cdn-icons-png.flaticon.com/512/709/709699.png"
        />
      </div>
    </header>
  );
};

export default Head;
