import DestinationsCard from "@/components/ui/DestinationsCard/DestinationsCard";
import { getDestinations } from "../api/getAPI";

export default async function Destinations() {
  const destinations = await getDestinations();

  return (
    <section className="">
      <div className="cssContainer">
        <div className="flex gap-4 flex-wrap">
          {destinations.map((item) => (
            <DestinationsCard
              key={item._id}
              destinations={item}
            ></DestinationsCard>
          ))}
        </div>
      </div>
    </section>
  );
}
