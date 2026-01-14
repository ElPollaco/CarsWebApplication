import axios from "axios";

const agent = axios.create({
    baseURL: "https://localhost:7045/api/"
});

agent.interceptors.request.use(config => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers!.Authorization = `Bearer ${token}`;
    }
    return config;
});

agent.interceptors.response.use(
    response => response,
    error => {
        const { data, status } = error.response;

        if (status === 400) {
            // ModelState errors
            if (data.errors) {
                const modelStateErrors: string[] = [];

                for (const key in data.errors) {
                    if (data.errors[key]) {
                        modelStateErrors.push(...data.errors[key]);
                    }
                }

                throw modelStateErrors;
            }

            throw [data];
        }

        throw error;
    }
);

export const Account = {
    login: (values: {
        email: string, 
        password: string
    }) => agent.post("/account/login", values),

    register: (values: {
        displayName: string,
        username: string,
        bio: string,
        email: string, 
        password: string
    }) => agent.post("/account/register", values),

    current: () => agent.get("/account")
};

export default agent;