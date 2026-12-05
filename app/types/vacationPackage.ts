export interface VacationPackage {
    _id: string;
    destination: string;
    nights: number;
    mealPlan: string;
    departureDate: Date;
    reviews: IReview[];
}
export interface IReview {
    _id: string;
    author: string;
    rating: number;
    comment: string;
}