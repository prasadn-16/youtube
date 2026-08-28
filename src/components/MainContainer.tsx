import FilterButtons from './FilterButtons'
import VideoContainer from './VideoContainer'
const MainContainer = () => {
  return (
    <section className="flex-1 min-w-0 px-4">
      <FilterButtons />
      <VideoContainer />
    </section>
  );
}

export default MainContainer;