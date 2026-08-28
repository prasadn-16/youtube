const VideoCard = ({ info }) => {
  const { snippet, statistics } = info;
  const { channelTitle, title, thumbnails, publishedAt } = snippet;

  // Helper to format numbers (e.g., 94113 -> 94.1K)
  const formatViews = (views) => {
    const num = Number(views);
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(1) + "K";
    return num;
  };

  // Helper to format the ISO date string to a readable format
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="flex flex-col gap-3 w-80 cursor-pointer group">
      {/* Thumbnail */}
      <div className="relative w-full h-44">
        <img
          className="w-full h-full rounded-xl object-cover group-hover:rounded-none transition-all duration-200"
          src={thumbnails?.medium?.url}
          alt={title}
        />
      </div>

      {/* Video Details */}
      <div className="flex gap-3 pr-4">
        {/* Channel Avatar Placeholder */}
        {/* Note: The standard /videos API doesn't return channel avatars, so we use the first letter */}
        <div className="w-9 h-9 rounded-full bg-gray-800 text-white flex items-center justify-center text-sm font-semibold shrink-0">
          {channelTitle.charAt(0).toUpperCase()}
        </div>

        {/* Text Information */}
        <div className="flex flex-col">
          {/* Title with line-clamp to prevent overflowing layout */}
          <h3 className="text-base font-semibold text-gray-900 line-clamp-2 leading-tight mb-1">
            {title}
          </h3>
          
          <div className="text-sm text-gray-600">
            <p className="hover:text-gray-900">{channelTitle}</p>
            <p>
              {formatViews(statistics?.viewCount)} views • {formatDate(publishedAt)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;