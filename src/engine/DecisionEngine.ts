export function compose(context: any) {

    const merchant = context.merchant;
    const trigger = context.trigger;

    if (!merchant || !trigger) {
        return {
            message: "Insufficient business context.",
            cta: "None",
            send_as: "Vera",
            suppression_key: "missing_context",
            rationale: "Merchant or trigger information is unavailable."
        };
    }

    const category = merchant.category || "Business";

    const offer = merchant.activeOffer?.name || "your active offer";
    const price = merchant.activeOffer?.price || "";

    const today = merchant.todayOrders || 0;
    const average = merchant.weeklyAverage || 1;

    const rating = merchant.rating || 0;

    const drop = Math.max(
        0,
        Math.round(((average - today) / average) * 100)
    );

    switch (trigger.type) {

        case "dip":

            if (category === "Restaurant") {

                return {

                    message:
                        `Today's orders (${today}) are ${drop}% below your weekly average (${average}). ` +
                        `Would you like me to promote ${offer} ${price ? `₹${price}` : ""} to nearby customers?`,

                    cta: "Yes, promote it",

                    send_as: "Vera",

                    suppression_key:
                        `dip_${offer.replace(/\s+/g, "_").toLowerCase()}_${price}`,

                    rationale:
                        `Restaurant orders are below average and an active offer is available.`

                };

            }

            if (category === "Salon") {

                return {

                    message:
                        `Appointments are lower than usual today. Promote your premium services to nearby customers.`,

                    cta: "Promote Services",

                    send_as: "Vera",

                    suppression_key: "salon_dip",

                    rationale:
                        "Appointment bookings are below average."

                };

            }

            if (category === "Gym") {

                return {

                    message:
                        `Today's member visits are below normal. Encourage inactive members with a limited-time membership offer.`,

                    cta: "Send Membership Offer",

                    send_as: "Vera",

                    suppression_key: "gym_dip",

                    rationale:
                        "Gym attendance has dropped."

                };

            }

            if (category === "Dentist") {

                return {

                    message:
                        `Patient appointments are lower than expected. Send recall reminders for pending dental checkups.`,

                    cta: "Recall Patients",

                    send_as: "Vera",

                    suppression_key: "dentist_dip",

                    rationale:
                        "Low appointment count detected."

                };

            }

            return {

                message:
                    `Business activity is below average today. Consider promoting your best-selling products.`,

                cta: "Promote Products",

                send_as: "Vera",

                suppression_key: "generic_dip",

                rationale:
                    "Business performance is below average."

            };

        case "spike":

            return {

                message:
                    `Excellent! Demand has increased today. Prepare additional inventory and staff to handle customer traffic.`,

                cta: "Prepare Inventory",

                send_as: "Vera",

                suppression_key: "sales_spike",

                rationale:
                    "Business demand has increased significantly."

            };

        case "festival":

            return {

                message:
                    `Upcoming festivals usually increase customer demand. Launch a festive campaign featuring ${offer}.`,

                cta: "Launch Festival Campaign",

                send_as: "Vera",

                suppression_key: "festival_campaign",

                rationale:
                    "Festival trigger provides an opportunity to improve sales."

            };

        case "research":

            return {

                message:
                    `Nearby competitors are actively running promotions. Review your pricing and campaign performance to stay competitive.`,

                cta: "View Business Insights",

                send_as: "Vera",

                suppression_key: "market_research",

                rationale:
                    "Market research indicates an opportunity for improvement."

            };

        case "recall":

            return {

                message:
                    `Some repeat customers have not visited recently. Send them a personalized reminder or exclusive offer.`,

                cta: "Send Recall Campaign",

                send_as: "Vera",

                suppression_key: "customer_recall",

                rationale:
                    "Inactive customers can be re-engaged."

            };

        default:

            return {

                message:
                    "No recommendation available.",

                cta:
                    "None",

                send_as:
                    "Vera",

                suppression_key:
                    "default",

                rationale:
                    "Unsupported trigger."

            };

    }

}