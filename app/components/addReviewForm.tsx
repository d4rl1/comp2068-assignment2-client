'use client';

import { useForm } from "react-hook-form";

interface FormData {
    author: string;
    rating: number;
    comment: string;
}

type Props = {
    id: string;
}
export default function AddReviewForm({ id }: Props) {
    const { register, handleSubmit, formState: { errors, isSubmitSuccessful }} = useForm<FormData>({
        defaultValues: {
            author: '',
            rating: 0,
            comment: ''
        }
    });

    const onSubmit = async (data: FormData) => {
        try {
            const payload = {
                author: data.author,
                rating: data.rating,
                comment: data.comment
            };

            const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!;

            const res: Response = await fetch(apiDomain + '/vacation-packages/' + id + '/reviews', {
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
        <>
            <h3>Add a Review</h3>
            {isSubmitSuccessful && <p className="success">Review Added</p>}
            <form onSubmit={handleSubmit(onSubmit)}>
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
                <button>Add Review</button>
            </form>
        </>
    );
};