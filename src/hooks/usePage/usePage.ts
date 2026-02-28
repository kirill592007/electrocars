import {paginationType} from "../../types/paginationType";

export const usePage = <T>(DB: T[], numberOfPage: number, cardsOnPage: number) => {
    const slicedDB = DB.slice((numberOfPage - 1) * cardsOnPage, numberOfPage * cardsOnPage)
    const quantityOfPages = Math.ceil(DB.length / cardsOnPage >= 1 ? DB.length / cardsOnPage : 1)

    let pagination: paginationType[] = []
    for (let i = 1; i <= quantityOfPages; i++) {
        pagination = [...pagination, {page: i, id: i}]
    }

    const changePage = (char: "+" | "-") => {
        if (char === "+" ? (quantityOfPages === numberOfPage) : (numberOfPage === 1)) {
            return char === "+" ? 1 : quantityOfPages
        } else {
            return char === "+" ? numberOfPage + 1 : numberOfPage - 1
        }
    }

    return {slicedDB, pagination, changePage}
}