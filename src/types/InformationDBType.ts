export interface InformationDBI {
    id: number;
    name: string
    img: string;
    title: string;
    subtitle: string;
    more: more[]
}
interface more {
    id: number;
    type: "title" | "mainTitle" | "subtitle" | "img"
    content: string
}