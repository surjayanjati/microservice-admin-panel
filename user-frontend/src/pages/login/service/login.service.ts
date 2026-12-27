



//// Main interface for the service class ---------------------------/

import type { ILoginResponse } from "../interface/interface";

export interface ILoginService {
    login: (email: string) => Promise<ILoginResponse>
};


//// Main class for the login service -------------------------------/

export class LoginService implements ILoginService {

    login = async (email: string): Promise<ILoginResponse> => {
        try {
            return await new Promise<ILoginResponse>((resolve) => {
                setTimeout(() => {
                    const data: ILoginResponse = {
                        message: 'Login successfull',
                        data: {
                            email,
                            _id: '12345'
                        },
                        success: true
                    };
                    resolve(data)
                }, 4000)
            })
        } catch (error) {
            throw new Error(error instanceof Error ? error.message : 'Login failed')
        }
    }

}