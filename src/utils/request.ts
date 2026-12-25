type RequestOptions = {
    params?: object;
    signal?: AbortSignal;
    timeout?: number;
};

const API_URL = (import.meta.env.VITE_API_BASE_URL || 'https://api.liuyuyang.net/api').replace(/\/+$/, '');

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
    const timeout = AbortSignal.timeout(data?.timeout ?? 5000);
    const res = await fetch(`${API_URL}${api}${getQuery(data?.params)}`, {
        method,
        ...(method === 'POST' ? {
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data ?? {}),
        } : {}),
        signal: data?.signal ? AbortSignal.any([data.signal, timeout]) : timeout,
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json() as Promise<ResponseData<T>>;
};
