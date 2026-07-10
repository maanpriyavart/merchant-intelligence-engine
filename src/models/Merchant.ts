export interface Merchant {
    id?: string;
    name: string;
    category: string;

    todayOrders: number;
    weeklyAverage: number;

    rating?: number;

    activeOffer?: {
        name: string;
        price: number;
    };

    previousCampaign?: string[];
}