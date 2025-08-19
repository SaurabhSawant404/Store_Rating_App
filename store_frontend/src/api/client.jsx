import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api",
    withCredentials: true,
});

let getAccessToken = () => null;
let refreshAccessToken = async () => null;

export const bindAuth = (getTokenFn, refreshFn) => {
    getAccessToken = getTokenFn;
    refreshAccessToken = refreshFn;
};

api.interceptors.request.use((cfg) => {
    const t = getAccessToken();
    if (t) cfg.headers.Authorization = `Bearer ${t}`;
    return cfg;
});

let isRefreshing = false;
let queue = [];

const resolveQueue = (err, token = null) => {
    queue.forEach(({ resolve, reject }) => {
        if (err) reject(err);
        else resolve(token);
    });
    queue = [];
};

api.interceptors.response.use(
    (res) => res,
    async (err) => {
        const original = err.config;
        const status = err.response?.status;

        if (!original || original.__isRetry) return Promise.reject(err);
        if (status === 401 || status === 403) {
            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    queue.push({ resolve, reject });
                }).then((token) => {
                    original.headers.Authorization = token ? `Bearer ${token}` : undefined;
                    original.__isRetry = true;
                    return api(original);
                });
            }

            try {
                isRefreshing = true;
                const newToken = await refreshAccessToken(); 
                resolveQueue(null, newToken);
                if (!newToken) throw new Error("No token after refresh");
                original.headers.Authorization = `Bearer ${newToken}`;
                original.__isRetry = true;
                return api(original);
            } catch (e) {
                resolveQueue(e, null);
                return Promise.reject(e);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(err);
    }
);

export default api;
