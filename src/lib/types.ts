export type Registration = {
    id: string;
    name: string;
    cpf: string;
    age: number;
    email: string;
    phone: string;
    paymentMethod: "À vista" | "Parcelado 2x";
    paymentP1: boolean;
    paymentP2: boolean;
    observations?: string;
    createdAt: string;
    updatedAt: string;
};
