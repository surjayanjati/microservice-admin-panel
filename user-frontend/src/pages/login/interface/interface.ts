

interface ILoginResponse {
    success: boolean;
    data: {
        email: string;
        _id: string;

    };
    message: string
};

export type { ILoginResponse }