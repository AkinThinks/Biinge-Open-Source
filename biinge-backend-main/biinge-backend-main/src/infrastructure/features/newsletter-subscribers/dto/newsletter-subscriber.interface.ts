export interface ICreateNewsletterSubscriber {
    email: string;
}

export interface IBulkCreateNewsletterSubscriber {
    userId: string;
    emails: string[];
}

export interface ICreateSubscriberSegment {
    segmentName: string;
    segmentDescription?: string;
}

export interface IUpdateSubscriberSegment {
    segmentName?: string;
    segmentDescription?: string;
}
