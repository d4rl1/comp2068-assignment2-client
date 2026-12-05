'use client';
 import {useForm} from 'react-hook-form';

 interface FormData{
     destination: string;
     nights: number;
     mealPlan: string;
     author: string;
     rating: number;
     comment: string;
 }

export default function CreateVacationPackage() {
    const { register, handleSubmit, formState: { errors, isSubmitSuccessful }} = useForm<FormData>({
        defaultValues: {
            destination: '',
            nights: 0,
            mealPlan: '',
            author: '',
            rating: 0,
            comment: ''
        }
    });

    const onSubmit = async (data: FormData) => {
        try {
            const payload = {
                destination: data.destination,
                nights: data.nights,
                mealPlan: data.mealPlan,
                reviews: [
                    {
                        author: data.author,
                        rating: data.rating,
                        comment: data.comment
                    }
                ]
            };

            const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!;

            const res: Response = await fetch(apiDomain + '/vacation-packages', {
                method: 'POST',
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
        <main>
            <h1>Add a Vacation Package</h1>
            {isSubmitSuccessful && <p className="success">Package Created</p>}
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
                <h2>First Review</h2>
                <fieldset>
                    <label htmlFor="author">Author:</label>
                    <input {...register("author", { required: "Author is required" })} />
                    {errors.author && <span className="error">{errors.author.message}</span>}
                </fieldset>
                <fieldset>
                    <label htmlFor="rating">Rating:</label>
                    <input type="number" min="1" {...register("rating", { required: "Rating is required" })} />
                    {errors.rating && <span className="error">{errors.rating.message}</span>}
                </fieldset>
                <fieldset>
                    <label htmlFor="comment">Comment:</label>
                    <input {...register("comment")} />
                </fieldset>
                <button>Save</button>
            </form>
        </main>
    );
};