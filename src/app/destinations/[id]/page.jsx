import { getDestinationsDetails } from "@/app/api/getAPI";

export default async function DestinationDetails({ params }) {
  const { id } = await params;
  // console.log(id);

  const destinationDetails = await getDestinationsDetails(id);
  console.log(destinationDetails);
  return (
    <section className="">
      <div className="cssContainer"></div>
    </section>
  );
}
