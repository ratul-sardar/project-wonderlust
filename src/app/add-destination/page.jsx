import AddDestinationForm from "@/components/ui/AddDestinationForm/AddDestinationForm";

export default function AddDestination() {
  return (
    <section className="">
      <div className="cssContainer flex flex-col items-center">
        <h1 className="w-full text-left mb-[60px]">Add New Travel Package</h1>

        <AddDestinationForm></AddDestinationForm>
      </div>
    </section>
  );
}
