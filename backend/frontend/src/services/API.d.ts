declare const api: {
    get: (url: string) => Promise<any>;
    delete: (url: string) => Promise<any>;
    // Ajoute d'autres méthodes si besoin
};
export default api; 