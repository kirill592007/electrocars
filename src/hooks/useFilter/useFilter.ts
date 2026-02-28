import {filtersType, values} from "../../types/FiltersType";
import {CatalogDB} from "../../Databases/Catalog";
import {useSearchParams, useLocation} from "react-router-dom";
import {Dispatch, SetStateAction, useEffect, useMemo, useState} from "react";

type useFilterParams = {
    filters: filtersType;
    setFilters: Dispatch<SetStateAction<filtersType>>
}

export const useFilter = ({filters, setFilters}: useFilterParams) => {
    const [searchParams, setSearchParams] = useSearchParams()
    const location = useLocation()
    const [search, setSearch] = useState('')
    useEffect(() => {
        location.pathname === "/catalog" && setSearchParams("page=1")
    }, [filters, search])

    const obj = {
        mileage: "",
        yearOfManufacture: "",
        price: ""
    }

    const filter = (type: values[], name: keyof typeof obj) => {
        return CatalogDB.filter(item => {
            let arr: boolean[] = []
            type.map(filter => {
                if (item[name] <= filter.secondValue && item[name] >= filter.firstValue) {
                    arr = [...arr, true]
                } else {
                    arr = [...arr, false]
                }
            })
            if (arr.includes(true)) {
                return item
            }
        })
    }

    const drive = CatalogDB.filter(item => filters.drive.includes(item.drive))
    const mileage = filter(filters.mileage.values, "mileage")
    const yearOfManufacture = filter(filters.yearOfManufacture.values, "yearOfManufacture")
    const price = filter(filters.price.values, "price")

    const driveAndMileage = !filters.mileage.isChecked ? drive :
        drive.length === 0 ? mileage :
            drive.filter(obj1 => mileage.some(obj2 => JSON.stringify(obj1) === JSON.stringify(obj2)))

    const yearOfManufactureAndPrice = !filters.yearOfManufacture.isChecked ? price :
        !filters.price.isChecked ? yearOfManufacture :
            price.filter(obj1 => yearOfManufacture.some(obj2 => JSON.stringify(obj1) === JSON.stringify(obj2)))

    const currentFilters = filters.drive.length === 0 && !filters.mileage.isChecked ? yearOfManufactureAndPrice :
        !filters.yearOfManufacture.isChecked && !filters.price.isChecked ? driveAndMileage :
            yearOfManufactureAndPrice.filter(obj1 => driveAndMileage.some(obj2 => JSON.stringify(obj1) === JSON.stringify(obj2)))

    const filteredCars = useMemo(() => {
        const filterArray = currentFilters.length === 0 ? CatalogDB : currentFilters

        const searchWords = /\s/.test(search) ? search.split(" ").filter(word => word !== '') : [search]
        return filterArray.filter(car => {
            let arr: boolean[] = []
            searchWords.map(word => {
                if (car.title.toLowerCase().includes(word.toLowerCase())) {
                    arr = [...arr, true]
                } else {
                    arr = [...arr, false]
                }
            })
            if (arr.every(v => v)) {
                return car
            }
        })
    }, [search, filters])

    const addFilterDrive = (value: string) => {
        if (!filters.drive.includes(value)) {
            setFilters(prev => ({...prev, drive: [...prev.drive, value]}))
        } else {
            const filterFilters = filters.drive.filter(item => value !== item)
            setFilters(prev => ({...prev, drive: filterFilters}))
        }
    }

    const addFilter = (firstParam: number, secondParam: number, type: values[], name: keyof typeof obj) => {
        const forComparison = {firstValue: firstParam, secondValue: secondParam}
        if (!type.some(filter => JSON.stringify(filter) === JSON.stringify(forComparison))) {
            setFilters(prev => ({...prev, [name]: {isChecked: true, values: [...prev[name].values, {firstValue: firstParam, secondValue: secondParam}]}}))
        } else {
            const filterFilters = type.filter(item => JSON.stringify(forComparison) !== JSON.stringify(item))
            setFilters(prev => ({...prev, [name]: {isChecked: prev[name].values.length !== 1, values: filterFilters}}))
        }
    }

    const filteredCatalog = search === '' ? (filters.drive.length === 0 && !filters.mileage.isChecked && !filters.yearOfManufacture.isChecked && !filters.price.isChecked ? CatalogDB : currentFilters) : filteredCars

    return {filteredCatalog, addFilter, addFilterDrive, search, setSearch}
}