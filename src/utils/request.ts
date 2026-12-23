type RequestOptions = {
    params?: object;
    revalidate?: number;
    signal?: AbortSignal;
};

const API_URL = 'https://api.liuyuyang.net/api';

const getQuery = (params?: RequestOptions['params']) => {
    const searchParams = new URLSearchParams();

    Object.entries(params ?? {}).forEach(([key, value]) => {
        if (Array.isArray(value)) {
            value.forEach((item) => {
                if (item !== undefined && item !== null && item !== '') {
                    searchParams.append(key, String(item));
                }
            });
        } else if (value !== undefined && value !== null && value !== '') {
            searchParams.append(key, String(value));
        }
    });

    const query = searchParams.toString();
    return query ? `?${query}` : '';
};

export const Request = async <T>(method: string, api: string, data?: RequestOptions) => {
    const res = await fetch(`${API_URL}${api}${getQuery(data?.params)}`, {
        method,
        headers: {
            'Content-Type': 'application/json',
        },
        ...(method === 'POST' ? { body: JSON.stringify(data ?? {}) } : {}),
        ...(data?.revalidate === undefined ? { cache: 'no-store' } : { next: { revalidate: data.revalidate } }),
        signal: data?.signal,
    });

    return res.json() as Promise<ResponseData<T>>;
};
