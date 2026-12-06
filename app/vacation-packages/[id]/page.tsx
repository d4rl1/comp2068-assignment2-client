export const instant = false;

import { VacationPackage } from "@/app/types/vacationPackage";
import AddReviewForm from "@/app/components/addReviewForm";

export default async function VacationPackageDetails({ params }: { params: { id: string }}) {
    const { id } = await params;

    const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!;

    const res: Response = await fetch(apiDomain + '/vacation-packages/' + id, {
        cache: "no-store"
    });

    if (!res.ok) {
        return (
            <main>
                <h1>Vacation Package Not Found</h1>
            </main>
        );
    }

    const vacationPackage: VacationPackage = await res.json();

    return (
        <main>
            <h1>Vacation Package Details</h1>
            <h2>{vacationPackage.destination}</h2>
            <h3>Nights: {vacationPackage.nights}</h3>
            <h3>Meal Plan: {vacationPackage.mealPlan}</h3>
            <h3>Departure: {new Date(vacationPackage.departureDate).toLocaleDateString()}</h3>
            {vacationPackage.reviews?.length > 0 &&
                <>
                    <h3>Reviews</h3>
                    <ul>
                        {vacationPackage.reviews.map((review) => (
                            <li key={review._id} className="card">
                                <p>Author: {review.author}</p>
                                <p>Rating: {review.rating}</p>
                                {review.comment && <p>Comment: {review.comment}</p>}
                            </li>
                        ))}
                    </ul>
                </>
            }
            <AddReviewForm id={id} />
        </main>
    );
};