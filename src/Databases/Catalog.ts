import {CatalogDBI} from "../types/CatalogDBType";

import Tesla_Model_3_Mid from '../assets/images/catalog/2018 Tesla Model 3 Mid.png'
import Tesla_Model_3_Mid_1 from '../assets/images/catalog/2018 Tesla Model 3 Mid 1.png'
import Tesla_Model_3_Mid_2 from '../assets/images/catalog/2018 Tesla Model 3 Mid 2.png'
import Tesla_Model_3_Mid_3 from '../assets/images/catalog/2018 Tesla Model 3 Mid 3.png'
import Tesla_Model_3_Mid_4 from '../assets/images/catalog/2018 Tesla Model 3 Mid 4.png'

import BMW_i3 from '../assets/images/catalog/2019 BMW i3.png'
import lion from '../assets/images/catalog/lion.jpg'
import ivan from '../assets/images/catalog/ivan.jpg'
import squirrel from '../assets/images/catalog/squirrel.jpg'
import tiger from '../assets/images/catalog/tiger.jpg'

import Chevrolet_Volt_II from '../assets/images/catalog/2016 Chevrolet Volt II.png'
import bee from '../assets/images/catalog/bee.jpg'
import cat from '../assets/images/catalog/cat.jpg'
import negr from '../assets/images/catalog/negr.jpg'
import oho from '../assets/images/catalog/oho.jpg'

import Tesla_Model_S60 from "../assets/images/catalog/2013 Tesla Model S60.png"
import cat2 from '../assets/images/catalog/cat2.jpg'
import croc from '../assets/images/catalog/croc.jpg'
import pork from '../assets/images/catalog/pork.jpg'
import uwu from '../assets/images/catalog/uwu.jpg'

import BMW_i3_REX from '../assets/images/catalog/2014 BMW i3 REX.png'
import kitten from '../assets/images/catalog/kitten.jpg'
import zolo from '../assets/images/catalog/zolo.jpg'
import penguin from '../assets/images/catalog/penguin.jpg'
import mops from '../assets/images/catalog/mops.jpg'

import second_Tesla_Model_S60 from '../assets/images/catalog/2014 Tesla Model S60.png'
import b from '../assets/images/catalog/b.jpg'
import zelensky from '../assets/images/catalog/zelensky.jpg'
import artem from '../assets/images/catalog/artem.jpg'
import ollo from '../assets/images/catalog/ollo.jpg'

import Tesla_Model_X from '../assets/images/catalog/2016 Tesla Model X.png'
import mini_tiger from '../assets/images/catalog/mini_tiger.jpg'
import cat_arbuz from '../assets/images/catalog/cat_arbuz.jpg'
import bread from '../assets/images/catalog/bread.jpg'
import dragon from '../assets/images/catalog/dragon.jpg'

import Chevrolet_Bolt from '../assets/images/catalog/2017 Chevrolet Bolt.png'
import scary_cat from '../assets/images/catalog/scary_cat.jpg'
import scary_dog from '../assets/images/catalog/scary_dog.jpg'
import very_scary_cat from '../assets/images/catalog/very_scary_cat.jpg'
import scary_goat from '../assets/images/catalog/scary_goat.jpg'

import Fiat_500e from '../assets/images/catalog/2017 Fiat 500e.png'
import horse from '../assets/images/catalog/horse.jpg'
import arbuz from '../assets/images/catalog/arbuz.jpg'
import tapki from '../assets/images/catalog/tapki.jpg'
import ohota from '../assets/images/catalog/ohota.jpg'

import second_BMW_I3_REX from '../assets/images/catalog/2018 BMW i3 REX.png'
import black_cat from '../assets/images/catalog/black_cat.jpg'
import orange_cat from '../assets/images/catalog/orange_cat.jpg'
import ti_kto from '../assets/images/catalog/ti_kto.jpg'
import shark from '../assets/images/catalog/shark.jpg'

import Tesla_Model_3_Mid_second from '../assets/images/catalog/2018 Tesla Model 3 Mid-second.png'
import fish from '../assets/images/catalog/fish.jpg'
import cool_fish from '../assets/images/catalog/cool_fish.jpg'
import smile_fish from '../assets/images/catalog/smile_fish.jpg'
import cat_fish from '../assets/images/catalog/cat_fish.jpg'

import Chevrolet_Bolt_second from '../assets/images/catalog/2017 Chevrolet Bolt-second.png'
import scary_dog2 from '../assets/images/catalog/scary_dog2.jpg'
import scary_cat2 from '../assets/images/catalog/scary_cat2.jpg'
import monster from '../assets/images/catalog/monster.jpg'
import cat_teeth from '../assets/images/catalog/cat_teeth.jpg'

import Nissan_Leaf from '../assets/images/catalog/2014 Nissan Leaf.png'
import cat_man from '../assets/images/catalog/cat_man.jpg'
import white_cat from '../assets/images/catalog/white_cat.jpg'
import wolf from '../assets/images/catalog/wolf.jpg'
import cat_flash from '../assets/images/catalog/cat_flash.jpg'

import BYD_E6 from '../assets/images/catalog/2015 BYD E6.png'
import cake from '../assets/images/catalog/cake.jpg'
import cool_horse from '../assets/images/catalog/cool_horse.jpg'
import cat_toilet from '../assets/images/catalog/cat_toilet.jpg'
import musk from '../assets/images/catalog/musk.jpg'

import Audi_e_Tron from '../assets/images/catalog/2019 Audi e-Tron.png'
import pig from '../assets/images/catalog/pig.jpg'
import bibizan from '../assets/images/catalog/bibizan.jpg'
import snowman from '../assets/images/catalog/snowman.jpg'
import chicken from '../assets/images/catalog/chicken.jpg'


export const CatalogDB: CatalogDBI[] = [
    {
        id: 1,
        name: "2018_Tesla_Model_3_Mid",
        img: Tesla_Model_3_Mid,
        title: "2018 Tesla Model 3 Mid",
        drive: "rwd",
        powerReserve: "420 км",
        mileage: 15534,
        yearOfManufacture: 2018,
        price: 16800,
        more: {
            imgs: [
                Tesla_Model_3_Mid,
                Tesla_Model_3_Mid_1,
                Tesla_Model_3_Mid_2,
                Tesla_Model_3_Mid_3,
                Tesla_Model_3_Mid_4
            ],
            brand: "Tesla",
            model: "Model 3 Mid Range",
            bodyType: "лифтбек",
            type: "Электромобиль",
            power: "258 л.с.",
            battery: "66 квт/ч",
            chargingTime: "9,5ч.",
            acceleration: "5,6 сек.",
            maxSpeed: "201 км/ч",
            description: [
                "TESLA MODEL 3 Mid Range",
                "Автомобиль прибыл из Америки, Без пробега по РБ. Машина в отличном состоянии как внешне, внутри, так и технически. Оригинальный пробег всего 25000км.",
                "Очень динамичный и вместительный электромобиль. Разгон до 100км за 5.6сек. Конец 2018 года, на процессоре Intel. Запас хода в среднем 420км, зарядка от CHADEMO 1 час 30 минут, зарядка от сети 220 около 9.5часов. Ёмкость Батареи 66kВт. Максимальная скорость 200км\\ч.",
                "Хорошая комплектация: кожаный салон, Подогревы сидений передних, климат контроль, бесключевой доступ, центральный замок, электро стекла и электро зеркала, складывания зеркал, датчик света и дождя, литые диски R19, порт быстрой зарядки CHADEMO, камера заднего вида, автопарковка, круиз контроль, заводская сигнализация, ABS и др. опции."
            ]
        }
    },
    {
        id: 2,
        name: "2019_BMW_i3",
        img: BMW_i3,
        title: "2019 BMW i3",
        drive: "rwd",
        powerReserve: "350 км + ДВС",
        mileage: 5177,
        yearOfManufacture: 2019,
        price: 15800,
        more: {
            imgs: [
                BMW_i3,
                lion,
                ivan,
                squirrel,
                tiger
            ],
            brand: "BMW",
            model: "2019 i3",
            bodyType: "liftbek",
            type: "Электромобиль",
            power: "574 л.с.",
            battery: "1 квт/ч",
            chargingTime: "4,5ч.",
            acceleration: "1,6 сек.",
            maxSpeed: "56 км/ч",
            description: [
                "Ого",
                "Класс",
                "Вот это да",
                "Да"
            ]
        }
    },
    {
        id: 3,
        name: "2016_Chevrolet_Volt_II",
        img: Chevrolet_Volt_II,
        title: "2016 Chevrolet Volt II",
        drive: "fwd",
        powerReserve: "85 км + ДВС",
        mileage: 26097,
        yearOfManufacture: 2016,
        price: 16800,
        more: {
            imgs: [
                Chevrolet_Volt_II,
                bee,
                cat,
                negr,
                oho
            ],
            brand: "Сневролет",
            model: "Volt II",
            bodyType: "liftbek",
            type: "Электромобиль",
            power: "435 л.с.",
            battery: "143 квт/ч",
            chargingTime: "4,55ч.",
            acceleration: "13,63 сек.",
            maxSpeed: "353 км/ч",
            description: [
                "wqdqF",
                "WEgwgewgaGE",
                "WERGGGwgGWGwgwGwwgw",
                "GwawgewegGWgEWGwggw"
            ]
        }
    },
    {
        id: 4,
        name: "2013_Tesla_Model_S60",
        img: Tesla_Model_S60,
        title: "2013 Tesla Model S60",
        drive: "rwd",
        powerReserve: "320 км",
        mileage: 146022,
        yearOfManufacture: 2013,
        price: 25500,
        more: {
            imgs: [
                Tesla_Model_S60,
                cat2,
                croc,
                uwu,
                pork
            ],
            brand: "Tesla",
            model: "S60",
            bodyType: "sldkjvksdhv",
            type: "Электромобиль",
            power: "435344 л.с.",
            battery: "13423 квт/ч",
            chargingTime: "34,55ч.",
            acceleration: "1333,63 сек.",
            maxSpeed: "5 км/ч",
            description: [
                "00000000000000000000000000000000",
                "онононононон",
                "ура",
                "ахахахаххахахахаха"
            ]
        }
    },
    {
        id: 5,
        name: "2014_BMW_i3_REX",
        img: BMW_i3_REX,
        title: "2014 BMW i3 REX",
        drive: "rwd",
        powerReserve: "130 км + ДВС",
        mileage: 70214,
        yearOfManufacture: 2014,
        price: 15800,
        more: {
            imgs: [
                BMW_i3_REX,
                kitten,
                mops,
                zolo,
                penguin
            ],
            brand: "BMW",
            model: "i3 REX",
            bodyType: "ne znau",
            type: "Электромобиль",
            power: "2 л.с.",
            battery: "23 квт/ч",
            chargingTime: "1 ч.",
            acceleration: "12,3 сек.",
            maxSpeed: "33 км/ч",
            description: [
                "0100101010101010101010100000001010011010100101010010101",
                "1010010101001010100110",
                "11001010101001011001",
                "101010010101010101010010110"
            ]
        }
    },
    {
        id: 6,
        name: "2014_Tesla_Model_S60",
        img: second_Tesla_Model_S60,
        title: "2014 Tesla Model S60",
        drive: "fwd",
        powerReserve: "320 км",
        mileage: 51822,
        yearOfManufacture: 2014,
        price: 27500,
        more: {
            imgs: [
                second_Tesla_Model_S60,
                ollo,
                zelensky,
                b,
                artem
            ],
            brand: "Tesla",
            model: "S60",
            bodyType: "ogoggog",
            type: "Электромобиль",
            power: "33 л.с.",
            battery: "2343 квт/ч",
            chargingTime: "3333,55ч.",
            acceleration: "3,22 сек.",
            maxSpeed: "3533333 км/ч",
            description: [
                "описание",
                "описание",
                "описание",
                "описание"
            ]
        }
    },
    {
        id: 7,
        name: "2016_Tesla_Model_X",
        img: Tesla_Model_X,
        title: "2016 Tesla Model X",
        drive: "awd",
        powerReserve: "467 км",
        mileage: 34796,
        yearOfManufacture: 2016,
        price: 68000,
        more: {
            imgs: [
                Tesla_Model_X,
                mini_tiger,
                cat_arbuz,
                bread,
                dragon
            ],
            brand: "Еуыдф",
            model: "X",
            bodyType: "eeeeeeeeee",
            type: "Электромобиль",
            power: "434445 л.с.",
            battery: "135543 квт/ч",
            chargingTime: "4,5555ч.",
            acceleration: "145543,63 сек.",
            maxSpeed: "353545 км/ч",
            description: [
                "wqdqwegtttttttF",
                "WEgwgweggarewahrhtathaewgaGE",
                "WERGGathahahhtahtahtahhaetrGwgGWGwgwGwwgw",
                "GwawgeeaethatehttttttttttttttttttttttegGWgEWGwggw"
            ]
        }
    },
    {
        id: 8,
        name: "2017_Chevrolet_Bolt",
        img: Chevrolet_Bolt,
        title: "2017 Chevrolet Bolt",
        drive: "fwd",
        powerReserve: "380 км",
        mileage: 27340,
        yearOfManufacture: 2017,
        price: 20900,
        more: {
            imgs: [
                Chevrolet_Bolt,
                scary_cat,
                scary_dog,
                very_scary_cat,
                scary_goat
            ],
            brand: "1",
            model: "1",
            bodyType: "1",
            type: "1",
            power: "1 л.с.",
            battery: "1 квт/ч",
            chargingTime: "1 ч.",
            acceleration: "1 сек.",
            maxSpeed: "1 км/ч",
            description: [
                "1",
                "1",
                "1",
                "1"
            ]
        }
    },
    {
        id: 9,
        name: "2017_Fiat_500e",
        img: Fiat_500e,
        title: "2017 Fiat 500e",
        drive: "fwd",
        powerReserve: "160 км",
        mileage: 31563,
        yearOfManufacture: 2017,
        price: 12500,
        more: {
            imgs: [
                Fiat_500e,
                horse,
                arbuz,
                tapki,
                ohota
            ],
            brand: "Fiat",
            model: "500e",
            bodyType: "bek",
            type: "Электромобиль",
            power: "3 л.с.",
            battery: "211 квт/ч",
            chargingTime: "2,6654ч.",
            acceleration: "12,53 сек.",
            maxSpeed: "5565 км/ч",
            description: [
                "эх",
                "ну да",
                "чтож поделать",
                "ну вот"
            ]
        }
    },
    {
        id: 10,
        name: "2018_BMW_i3_REX",
        img: second_BMW_I3_REX,
        title: "2018 BMW i3 REX",
        drive: "rwd",
        powerReserve: "250 + 150 км",
        mileage: 4225,
        yearOfManufacture: 2018,
        price: 27900,
        more: {
            imgs: [
                second_BMW_I3_REX,
                black_cat,
                orange_cat,
                ti_kto,
                shark
            ],
            brand: "ИЬЦ",
            model: "i3 REX",
            bodyType: "machina",
            type: "Электромобиль",
            power: "1 + 34 л.с.",
            battery: "2 * 34 квт/ч",
            chargingTime: "32 * 2 + 56ч.",
            acceleration: "13,63 * 45 сек.",
            maxSpeed: "222333 + 1 км/ч",
            description: [
                "Математику",
                "надо",
                "изучать",
                "олололололлолоол"
            ]
        }
    },
    {
        id: 11,
        name: "2018_Tesla_Model_3_Mid_second",
        img: Tesla_Model_3_Mid_second,
        title: "2018 Tesla Model 3 Mid",
        drive: "rwd",
        powerReserve: "420 км",
        mileage: 33864,
        yearOfManufacture: 2018,
        price: 37700,
        more: {
            imgs: [
                Tesla_Model_3_Mid_second,
                fish,
                cool_fish,
                smile_fish,
                cat_fish
            ],
            brand: "Tesla",
            model: "Опять",
            bodyType: "tesla",
            type: "Электромобиль",
            power: "0 л.с.",
            battery: "0 квт/ч",
            chargingTime: "0ч.",
            acceleration: "0 сек.",
            maxSpeed: "0 км/ч",
            description: [
                "все",
                "по",
                "нулям",
                "о"
            ]
        }
    },
    {
        id: 12,
        name: "2017_Chevrolet_Bolt_second",
        img: Chevrolet_Bolt_second,
        title: "2017 Chevrolet Bolt",
        drive: "fwd",
        powerReserve: "420 км",
        mileage: 34610,
        yearOfManufacture: 2017,
        price: 22900,
        more: {
            imgs: [
                Chevrolet_Bolt_second,
                scary_dog2,
                scary_cat2,
                monster,
                cat_teeth
            ],
            brand: "Сневролет",
            model: "Bolt opyat",
            bodyType: "ex",
            type: "Электромобиль",
            power: "много",
            battery: "мало квт/ч",
            chargingTime: "много",
            acceleration: "мало сек.",
            maxSpeed: "много км/ч",
            description: [
                "oчень",
                "мало",
                "или много",
                "описания"
            ]
        }
    },
    {
        id: 13,
        name: "2014_Nissan_Leaf",
        img: Nissan_Leaf,
        title: "2014 Nissan Leaf",
        drive: "fwd",
        powerReserve: "120 км",
        mileage: 68350,
        yearOfManufacture: 2014,
        price: 9500,
        more: {
            imgs: [
                Nissan_Leaf,
                cat_man,
                white_cat,
                wolf,
                cat_flash
            ],
            brand: "Тшыыфт",
            model: "Leaf",
            bodyType: "lllliftbbbbbbbbbbbek",
            type: "Электромобиль",
            power: "Leaf л.с.",
            battery: "Leaf квт/ч",
            chargingTime: "Leafч.",
            acceleration: "Leaf сек.",
            maxSpeed: "Leaf км/ч",
            description: [
                "Leaf",
                "Leaf",
                "Leaf",
                "Leaf"
            ]
        }
    },
    {
        id: 14,
        name: "2015_BYD_E6",
        img: BYD_E6,
        title: "2015 BYD E6",
        drive: "rwd",
        powerReserve: "300 км",
        mileage: 80778,
        yearOfManufacture: 2015,
        price: 8500,
        more: {
            imgs: [
                BYD_E6,
                musk,
                cat_toilet,
                cool_horse,
                cake
            ],
            brand: "BYD",
            model: "E6",
            bodyType: "0",
            type: "Электромобиль",
            power: "666 л.с.",
            battery: "666 квт/ч",
            chargingTime: "6,66.",
            acceleration: "66,6 сек.",
            maxSpeed: "666 км/ч",
            description: [
                "666",
                "666",
                "666",
                "666"
            ]
        }
    },
    {
        id: 15,
        name: "2019_Audi_e_Tron",
        img: Audi_e_Tron,
        title: "2019 Audi e-Tron",
        drive: "awd",
        powerReserve: "446 км",
        mileage: 13000,
        yearOfManufacture: 2019,
        price: 16800,
        more: {
            imgs: [
                Audi_e_Tron,
                pig,
                bibizan,
                snowman,
                chicken
            ],
            brand: "Audi",
            model: "Tron",
            bodyType: "liftbek",
            type: "Электромобиль",
            power: "435 л.с.",
            battery: "143 квт/ч",
            chargingTime: "4,55ч.",
            acceleration: "13,63 сек.",
            maxSpeed: "353 км/ч",
            description: [
                "Трон",
                "стоит",
                "царя",
                "не видно"
            ]
        }
    },
]