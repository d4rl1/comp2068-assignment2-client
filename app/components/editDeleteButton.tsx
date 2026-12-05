'use client';
import Link from "next/link";

type Props = {
    id: string
}

export default function EditDeleteButtons({ id }: Props) {
    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this package?')) {
            const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!;

            await fetch(apiDomain + '/vacation-packages/' + id, {
                method: 'DELETE'
            });
        }
    }

    return (
        <>
            <Link href={'/vacation-packages/' + id + '/edit'} className="button">Edit</Link>
            <button onClick={() => handleDelete(id)}>Delete</button>
        </>
    );
}