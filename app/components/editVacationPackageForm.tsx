'use client';

import { VacationPackage } from "@/app/types/vacationPackage";
import { useForm } from "react-hook-form";

interface FormData {
    destination: string;
    nights: number;
    mealPlan: string;
}

type Props = {
    id: string;
    vacationPackage: VacationPackage;
}

export default function EditVacationPackageForm({ id, vacationPackage }: Props) {
    const { register, handleSubmit, formState: { errors, isSubmitSuccessful }} = useForm<FormData>({
        defaultValues: {
            destination: vacationPackage.destination,
            nights: vacationPackage.nights,
            mealPlan: vacationPackage.mealPlan
        }
    });

    const onSubmit = async (data: FormData) => {
        try {
            const payload = {
                destination: data.destination,
                nights: data.nights,
                mealPlan: data.mealPlan
            };

            const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!;

            const res: Response = await fetch(apiDomain + '/vacation-packages/' + id, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const apiResponse = await res.json();
            console.log(apiResponse);
        }
        catch (error: unknown) {
            console.log(error);
        }
    }

    return (
        <>
            {isSubmitSuccessful && <p className="success">Package Updated</p>}
            <form onSubmit={handleSubmit(onSubmit)}>
                <fieldset>
                    <label htmlFor="destination">Destination:</label>
                    <input {...register("destination", { required: "Destination is required" })} />
                    {errors.destination && <span className="error">{errors.destination.message}</span>}
                </fieldset>
                <fieldset>
                    <label htmlFor="nights">Nights:</label>
                    <input type="number" min="1" {...register("nights", { required: "Nights is required" })} />
                    {errors.nights && <span className="error">{errors.nights.message}</span>}
                </fieldset>
                <fieldset>
                    <label htmlFor="mealPlan">Meal Plan (Room Only, Breakfast or All-Inclusive):</label>
                    <input {...register("mealPlan", { required: "Meal Plan is required" })} />
                    {errors.mealPlan && <span className="error">{errors.mealPlan.message}</span>}
                </fieldset>
                <button>Save</button>
            </form>
        </>
    );
};