import axios, { AxiosRequestConfig } from 'axios';

type H5FetchInit = Omit<RequestInit, 'body'> & {
    body?: any;
    maxRedirects?: number;
    cookie?: Record<string, string>;
    params?: Record<string, string | number | boolean | undefined>;
};

// 统一 axios 实例，所有请求都由该实例发出
const client = axios.create({
    adapter: ['fetch', 'xhr', 'http'],
    fetchOptions: {
        cache: 'no-store',
    }
});

const HOST_MAP = {
    c: 'app.c.nf.migu.cn',
    cv: 'app.c.vip.migu.cn',
    u: 'app.u.nf.migu.cn',
    p: 'passport.migu.cn',
    _b: '/bmw',
    _21: '/MIGUM2.0/v1.0',
    _22: '/MIGUM2.0/v2.0',
    _31: '/MIGUM3.0/v1.0',
    _3: '/MIGUM3.0',
    _2: '/MIGUM2.0',
    _s: '/strategy',
    _p: '/pc',
    _u: '/user',
} as const
const parseMGHost = (url: string): string => {
    let h_x = 0, p_x = 0; // http, path
    if (url.startsWith('https://')) h_x = 7;
    if (url.startsWith('http://')) h_x = 6;
    if (h_x !== 0) return url;
    p_x = url.indexOf('/', h_x);
    const alias = url.slice(h_x, p_x).split('_');
    for (let i = 0; i < alias.length; i++) {
        alias[i] = HOST_MAP[((i === 0 ? '' : '_') + alias[i]) as keyof typeof HOST_MAP] || '';
    }
    return 'https://' + alias.join('') + url.slice(p_x);
}

// 内部请求函数
export const _fetch = async (url: string, init?: H5FetchInit & AxiosRequestConfig) => {
    const method = (init?.method || 'GET').toUpperCase();
    const headersRaw = init?.headers;
    let headers: Record<string, string> = {};

    if (headersRaw) {
        if (headersRaw instanceof Headers) {
            headersRaw.forEach((value, key) => {
                headers[key] = value;
            });
        } else if (Array.isArray(headersRaw)) {
            headersRaw.forEach(([key, value]) => {
                headers[key] = value;
            });
        } else {
            headers = headersRaw as Record<string, string>;
        }
    }

    const axiosConfig: AxiosRequestConfig = {
        url,
        method,
        headers,
        params: init?.params,
        maxRedirects: init?.maxRedirects,
        data: init?.body,
        responseType: init?.responseType,
        timeout: init?.timeout,
    };

    if (init?.signal) {
        axiosConfig.signal = init.signal;
    }

    return await client(axiosConfig);
};

// fetch API 兼容层,只返回 body
export const h5fetch = async (url: string, init?: H5FetchInit & AxiosRequestConfig):  Promise<any> => {
    url = parseMGHost(url);
    const response = await _fetch(url, init);
    return response.data;
};

// 带 Cookie 处理的请求函数,自动设置并提取 cookie
export const ckfetch = async (
    url: string,
    init?: RequestInit & AxiosRequestConfig & {
        cookie?: Record<string, string>;
    }
): Promise<{ data: any; cookies: Record<string, string> }> => {
    const cookieHeader = init?.cookie
        ? Object.entries(init.cookie).map(([k, v]) => `${k}=${v}`).join('; ')
        : '';

    const newHeaders: Record<string, string> = {};
    if (init?.headers) {
        if (init.headers instanceof Headers) {
            init.headers.forEach((value, key) => {
                newHeaders[key] = value;
            });
        } else if (Array.isArray(init.headers)) {
            init.headers.forEach(([key, value]) => {
                newHeaders[key] = value;
            });
        } else {
            Object.assign(newHeaders, init.headers);
        }
    }
    if (cookieHeader)  newHeaders['Cookie'] = cookieHeader;

    url = parseMGHost(url);
    const response = await _fetch(url, { ...init, headers: newHeaders });

    const cookies: Record<string, string> = {};
    const setCookieRaw = response.headers['set-cookie'] as string | string[] | undefined;
    if (setCookieRaw) {
        const setCookies = Array.isArray(setCookieRaw) ? setCookieRaw : [setCookieRaw];
        for (const item of setCookies.flatMap(c => c.split(',').map(s => s.trim()))) {
            const [pair] = item.split(';');
            const eqIndex = pair.indexOf('=');
            if (eqIndex > 0) {
                const key = pair.slice(0, eqIndex).trim();
                const value = pair.slice(eqIndex + 1).trim();
                if (value) cookies[key] = value;
            }
        }
    }

    return {
        data: response.data,
        cookies
    };
};