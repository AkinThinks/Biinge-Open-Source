const PAGINATION_THRESHOLD = 10;

/**
 * Paginates the data
 * @param page The page number
 * @param threshold The threshold
 * @returns The skip and take values
 */
export function paginate(page?: number, threshold?: number) {
    console.log({ page, threshold });

    let skip: number;
    let take: number;
    if (!page) {
        page = 1;
    }
    if (threshold) {
        skip = threshold * (page - 1);
        take = threshold;
    } else {
        skip = PAGINATION_THRESHOLD * (page - 1);
        take = PAGINATION_THRESHOLD;
    }
    return { skip, take };
}
