import { VacationPackage } from "@/app/types/vacationPackage";
import Link from "next/link";
import EditDeleteButtons from "@/app/components/editDeleteButton";

export const instant = false;

export default async function VacationPackages(){
    const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!;
    const response = await fetch(apiDomain + '/vacation-packages', {
        cache: "no-store",
    });

    if (!response.ok) {
        return (
          <main>
              <h1>Vacation Packages</h1>
              <p>No packages found</p>
              <Link href="/vacation-packages/create" className="button">Add a Package</Link>
          </main>
        );
    }
    const vacationPackages: VacationPackage[] = await response.json();

    return (
        <main>
            <h1>Vacation Packages</h1>
            <Link href="/vacation-packages/create" className="button">Add a Package</Link>
            <ul>
                {vacationPackages.map((vacationPackage) => (
                    <li key={vacationPackage._id} className="card">
                        <Link href={'/vacation-packages/' + vacationPackage._id}>
                            <h2>{vacationPackage.destination}</h2>
                            <p>Nights: {vacationPackage.nights}</p>
                            <p>Meal Plan: {vacationPackage.mealPlan}</p>
                            <p>Departure: {new Date(vacationPackage.departureDate).toLocaleDateString()}</p>
                        </Link>
                        <EditDeleteButtons id={vacationPackage._id} />
                    </li>
                ))}
            </ul>
        </main>
    )
}
