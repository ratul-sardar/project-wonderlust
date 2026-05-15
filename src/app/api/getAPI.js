// To get all the destinations from the database
export async function getDestinations() {
  const res = await fetch(`http://localhost:5000/destinations`);
  const data = await res.json();

  return data;
}

// To get a single destinations data from the datatbase
export async function getDestinationsDetails(id) {
  const res = await fetch(`http://localhost:5000/destinations${id}`);
  const data = res.json();

  return data;
}
