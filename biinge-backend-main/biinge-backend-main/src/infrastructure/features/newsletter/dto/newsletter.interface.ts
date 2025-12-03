export interface GenerateNewsletter {
    userId: string
    videoId: string
}

export interface CreateNewsletter {
    readonly title: string;
    readonly content: string;
    readonly videoId: string;
    userId: string;
}