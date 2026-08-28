import { useEffect, useState } from "react";
import { YOUTUBE_API_KEY } from "../constants/constant";
import VideoCard from "./VideoCard";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
const VideoContainer = () => {
  const [videos, setVideos] = useState([]);
  useEffect(() => {
    async function YTData() {
      const promiseData = await fetch(YOUTUBE_API_KEY);
      const data = await promiseData.json();
      setVideos(data.items);
    }
    YTData();
  }, []);
  return (
    <section className="flex-1 min-w-0 mt-8 flex flex-wrap gap-5">
      {videos.length > 0 ? (
        videos.map((video) => (
          <Link to={"/watch?v=" + video.id}>
            <VideoCard info={video} />
          </Link>
        ))
      ) : (
        <Shimmer />
      )}
    </section>
  );
};

export default VideoContainer;
