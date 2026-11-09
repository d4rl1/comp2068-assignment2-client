import { VacationPackage } from "@/app/types/vacationPackage";

export default async function VacationPackages() {
    "use cache";
    // get the vacation packages from our express api (assignment 1)
    const response: Response = await fetch('http://localhost:4000/api/v1/vacation-packages');

    // read the json into an array that uses our VacationPackage type
    const vacationPackages: VacationPackage[] = await response.json();

    return (
        <main>
            <h1>Vacation Packages</h1>
            <ul>
                {vacationPackages.map((vacationPackage) => (
                    <li key={vacationPackage._id} className="card">
                        <h2>{vacationPackage.destination}</h2>
                        <p>Nights: {vacationPackage.nights}</p>
                        <p>Meal Plan: {vacationPackage.mealPlan}</p>
                        <p>Departure: {new Date(vacationPackage.departureDate).toLocaleDateString()}</p>
                    </li>
                ))}
            </ul>
        </main>
    )
}