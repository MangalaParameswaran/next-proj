import axios from 'axios'

interface Params {
  params: { name: string }
}

export default async function First({ params }: Params) {
  const { name } = await params;
  const [ageRes, genderRes, countryRes] = await Promise.all([
    axios.get(`https://api.agify.io/?name=${name}`),
    axios.get(`https://api.genderize.io/?name=${name}`),
    axios.get(`https://api.nationalize.io/?name=${name}`),
  ]);
  return (
    <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
      <h2>Name: {name}</h2>
      <p>Age: {ageRes.data.age}</p>
      <p>Gender: {genderRes.data.gender}</p>
      <p>Country: {countryRes.data.country[0].country_id}</p>
    </main>
  );
}
