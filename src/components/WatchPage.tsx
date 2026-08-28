import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { closeMenu } from "../stores/appSlice";
import { useSearchParams } from "react-router-dom";

const WatchPage = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  
  // Extracts the 'v' parameter from the URL (e.g., /watch?v=VIDEO_ID)
  const videoId = searchParams.get("v");

  useEffect(() => {
    dispatch(closeMenu());
  }, [dispatch]); // Added dependency array to prevent infinite dispatches

  return (
    <div className="flex-1 min-w-0 p-4 sm:p-6 lg:px-8">
      {/* Video Player Container */}
      <div className="w-full max-w-5xl">
        
        {/* Tailwind 'aspect-video' automatically maintains a 16:9 ratio */}
        <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black shadow-lg">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
            title="YouTube video player"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>

        {/* Video Details Placeholder (To be populated later) */}
        <div className="mt-4">
          <h1 className="text-xl font-bold text-gray-900 line-clamp-2">
            {/* Title will go here once you fetch the single video data */}
            Loading...
          </h1>
        </div>

      </div>
    </div>
  );
};

export default WatchPage;