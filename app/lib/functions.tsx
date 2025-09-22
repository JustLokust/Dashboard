import { Config } from "./config";

type ModalElement = {
    title: string;
    content?: string;
    type: string;
};

export const Functions = {
    async loadCards() {
        const data = (await fetch(Config.api + "cards")).json()
        return data
    },
    async addCard(name: string, iconLink: string, url: string) {
        await fetch(Config.api + "cards", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                Name: name,
                IconLink: iconLink,
                Link: url,
            }),
        });
    },
    async editCard(newname: string, newiconLink: string, newurl: string, id: number) {
        await fetch(Config.api + "cards?id=eq." + id, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                Name: newname,
                IconLink: newiconLink,
                Link: newurl,
            }),
        });
    },
    async deleteCard(id: number) {
        await fetch(Config.api + "cards?id=eq." + id, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
        });
    },
    async createModal() {

    }
};