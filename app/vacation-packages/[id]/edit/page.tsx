import EditVacationPackageForm from "@/app/components/editVacationPackageForm";
import { VacationPackage } from "@/app/types/vacationPackage";

export const instant = false;

export default async function EditVacationPackagePage({ params }: { params: { id: string }}) {
    const { id } = await params;

    const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!;

    const res: Response = await fetch(apiDomain + '/vacation-packages/' + id);

    if (!res.ok) {
        return (<h1>Could not load Vacation Package</h1>);
    }

    const vacationPackage: VacationPackage = await res.json();

    return (
        <main>
            <h1>Edit Vacation Package</h1>
            <EditVacationPackageForm id={id} vacationPackage={vacationPackage} />
        </main>
    );
}