import { Suspense } from "react";
import { HomeListings } from "@/components/home-listings";
import { LoadingIndicator } from "@/components/loading-indicator";
import { rooms } from "@/data/rooms";

const Home = () => {
  return (
    <main>
      <Suspense fallback={<LoadingIndicator />}>
        <HomeListings rooms={rooms} />
      </Suspense>
    </main>
  );
};

export default Home;
