const Shimmer = () => {
  // Generate an array of 10 empty items to map over
  const shimmerCards = Array(10).fill("");

  return (
    <div className="flex flex-wrap gap-4 p-4">
      {shimmerCards.map((_, index) => (
        <div key={index} className="flex flex-col gap-3 w-80">
          {/* Thumbnail Skeleton */}
          <div className="w-full h-44 rounded-lg bg-gray-200 animate-pulse"></div>
          
          {/* Details Section */}
          <div className="flex gap-3">
            {/* Avatar Skeleton */}
            <div className="w-9 h-9 rounded-full bg-gray-200 animate-pulse shrink-0"></div>
            
            {/* Text Lines Skeleton */}
            <div className="flex flex-col gap-2 flex-1 pt-1">
              <div className="h-3 w-11/12 rounded bg-gray-200 animate-pulse"></div>
              <div className="h-3 w-3/5 rounded bg-gray-200 animate-pulse"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Shimmer;