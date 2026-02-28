import {InformationDBI} from "../types/InformationDBType";

import information1_0 from '../assets/images/information/information1-0.png'
import information1_1 from '../assets/images/information/information1-1.png'
import information1_2 from '../assets/images/information/information1-2.png'
import information1_3 from '../assets/images/information/information1-3.png'
import information1_4 from '../assets/images/information/information1-4.png'
import information1_5 from '../assets/images/information/information1-5.png'
import information1_6 from '../assets/images/information/information1-6.png'

import information2_0 from '../assets/images/information/information2-0.png'
import information2_1 from '../assets/images/information/information2-1.jpg'
import information2_2 from '../assets/images/information/information2-2.jpg'

import information3_0 from '../assets/images/information/information3-0.png'
import information3_1 from '../assets/images/information/information3-1.jpg'
import information3_2 from '../assets/images/information/information3-2.jpg'

import information4_0 from '../assets/images/information/information4-0.png'
import information4_1 from '../assets/images/information/information4-1.jpg'
import information4_2 from '../assets/images/information/information4-2.jpg'

import information5_0 from '../assets/images/information/information5-0.png'
import information5_1 from '../assets/images/information/information5-1.jpg'
import information5_2 from '../assets/images/information/information5-2.jpg'

import information6_0 from '../assets/images/information/information6-0.jpg'
import information6_1 from '../assets/images/information/information6-1.jpg'
import information6_2 from '../assets/images/information/information6-2.jpg'

export const InformationDB: InformationDBI[] = [
    {
        id: 1,
        name: "1",
        img: information1_0,
        title: "Chevrolet Bolt 2021: только хорошие новости! Обновился, снизил цену, обзавелся новой версией и получил автопилот второго уровня.",
        subtitle: "В Беларуси Chevrolet Bolt набирает популярность, ведь он является одним из самых доступных подержанных электрокаров с большим пробегом на одной зарядке. А на американском рынке уже появилась обновленная версия. Причем не одна: обновленный Chevrolet Bolt EV обзавелся “братом” в виде кроссоверной версии Chevrolet Bolt EUV.",
        more: [
            {
                id: 1,
                type: "mainTitle",
                content: "У хэтчбeка Chevrolet Bolt появился собрат-кроссовер: Chevrolet Bolt EUV."
            },
            {
                id: 2,
                type: "title",
                content: "Две версии Chevrolet Bolt: хэтчбек EV и кроссовер EUV."
            },
            {
                id: 3,
                type: "subtitle",
                content: "С 2021 года помимо привычного хэтчбека Bolt EV покупатели могут приобрести и псевдо-кроссовер Bolt EUV. Он выше и длиннее своего собрата: колесная база увеличена до 2675 мм, а за счет более высокой посадки запас места в салоне стал больше."
            },
            {
                id: 4,
                type: "img",
                content: information1_1
            },
            {
                id: 5,
                type: "title",
                content: "Цены - вниз."
            },
            {
                id: 6,
                type: "subtitle",
                content: "Рестайлинговый Chevrolet Bolt порадовал поклонников не только обновленной внешностью, продвинутыми дорожными “ассистентами”, но и скидками. Снижены цены на все версии: базовая версия Bolt EV подешевела сразу на $5000, и теперь стоит от $31995. Кроссовер Bolt EUV чуть дороже - от $33995."
            },
            {
                id: 7,
                type: "img",
                content: information1_2
            },
            {
                id: 8,
                type: "title",
                content: "Обновленный снаружи, обновленный внутри."
            },
            {
                id: 9,
                type: "subtitle",
                content: "Оговоримся сразу: о смене поколений речь не идет. В ходе рестайлинга (или как его еще называют, фейслифтинга), Chevrolet Bolt сохранил прежнюю платформу и кузов, а отличия скрываются только в деталях. У него новые бамперы спереди и сзади, новая оптика и иная передняя решетка. \n" +
                    "\n" +
                    "Внутри обновлений больше: интерьер действительно можно назвать полностью новым. Новая панель, рулевое колесо, передние кресла и 10,2-дюймовый экран мультимедийной панели. Изменился даже алгоритм управления режимами движения - теперь “паркинг” “драйв”, “нейтраль” и “реверс” включаются кнопками.\n" +
                    "\n" +
                    "Новые позиции в списке оснащения - вентиляция передних кресел и подогрев переднего и заднего рядов у хэтчбека, и опционная панорамная крыша для кроссовера."
            },
            {
                id: 10,
                type: "img",
                content: information1_3
            },
            {
                id: 11,
                type: "title",
                content: "Обновленный “софт”."
            },
            {
                id: 12,
                type: "subtitle",
                content: "Кроссовер Chevrolet Bolt EUV одним из первых получил автопилот второго уровня - систему Super Cruise. Правда, пока пользоваться им можно только в США и Канаде, на специально “оцифрованных” дорогах, где электронный ассистент знает все до деталей. \n" +
                    "\n" +
                    "На остальных дорогах пока придется довольствоваться ассистентами попроще. Хотя как сказать: семейство Bolt 2021 года имеет целый пакет электронных систем безопасности: удержание в полосе, автоматическое переключения с дальнего света на ближний, обнаружение пешеходов, предупреждение о лобовом столкновении, индикатор дистанции и автоматическое экстренное торможение."
            },
            {
                id: 13,
                type: "img",
                content: information1_4
            },
            {
                id: 14,
                type: "title",
                content: "“Одна педаль” и большие пробеги на одной зарядке."
            },
            {
                id: 15,
                type: "subtitle",
                content: "Всем известно, что рекуперация - это большой плюс для электрокаров. Ведь каждый раз, когда вы отпускаете педаль “газа”, электромотор начинает работать как генератор - и заряжает батарею. А для того, чтобы делать это эффективнее, обновленный Bolt получил систему “одна педаль”. Теперь, после отпускания “газа”, он замедляется интенсивнее, вплоть до полной остановки. Это позволяет ездить в обычных режимах вообще без касания педали тормоза."
            },
            {
                id: 16,
                type: "img",
                content: information1_5
            },
            {
                id: 17,
                type: "subtitle",
                content: "И в сочетании с батареей увеличенной емкости (с 60 до 65 кВт ч), которую Bolt получил в прошлом году, это позволяет добиться приличных пробегов на одной зарядке. У хэтчбека он составляет 416 км, у более высокого и массивного кроссовера EUV - 402 км.\n" +
                    "\n" +
                    "Также появился зарядный шнур Dual Level Charge со сменной вилкой для разных типов зарядок. И если это мощная станция, хэтчбек Bolt за 30 минут набирает 161 км пробега, а кроссовер - 153 км."
            },
            {
                id: 18,
                type: "img",
                content: information1_6
            },
            {
                id: 19,
                type: "subtitle",
                content: "Заинтересовались? Тогда пишите, звоните, приезжайте в ИнкоАвто. Подберем, доставим, растаможим и отправим в любой регион СНГ!"
            },
        ]
    },
    {
        id: 2,
        name: "2",
        img: information2_0,
        title: "Обновленные Model S и Model X: все модификации, характеристики, цены.",
        subtitle: "Лифтбек Tesla Model S выпускается с 2012 года - и все это время он оставался неизменным. Но сегодня компания просто ошарашила поклонников новостями о кардинальном обновлении модельного ряда. Представлены новые модификации Tesla Model S и Tesla Model X,  а также “горячие” версии Tesla Model S Plaid и Tesla Model S Plaid+.",
        more: [
            {
                id: 1,
                type: "mainTitle",
                content: "Как такое возможно"
            },
            {
                id: 2,
                type: "img",
                content: information2_1
            },
            {
                id: 3,
                type: "subtitle",
                content: "ddddddddddddddddddddddddddddddd"
            },
            {
                id: 4,
                type: "img",
                content: information2_2
            }
        ]
    },
    {
        id: 3,
        name: "3",
        img: information3_0,
        title: "Что мы знаем об электрическом Ford Mustang?",
        subtitle: "Ходят слухи, что Ford Mustang Mach-E выйдет сразу же после окончания карантина. В сегодняшнем выпуске мы расскажем о всём, что известно о новом \"Мустанге\" от компании Ford.",
        more: [
            {
                id: 1,
                type: "mainTitle",
                content: "837823685753rt5"
            },
            {
                id: 2,
                type: "title",
                content: "одоододододдодододо"
            },
            {
                id: 3,
                type: "img",
                content: information3_1
            },
            {
                id: 4,
                type: "subtitle",
                content: "====================================="
            },
            {
                id: 5,
                type: "img",
                content: information3_2
            }
        ]
    },
    {
        id: 4,
        name: "4",
        img: information4_0,
        title: "Обзор нового Renault Zoe 2021. Хорош, но есть к чему придраться.",
        subtitle: "Renault Zoe - небольшой электромобиль с достойной мощностью и впечатляющим запасом хода. Салон у этой модели далеко не самый просторный среди конкурентов, да и некоторые материалы выглядят немного дешево. А в остальных преимуществах и недостатках Renault Zoe предлагаем разобраться в нашем обзоре.",
        more: [
            {
                id: 1,
                type: "mainTitle",
                content: "Что это такое?"
            },
            {
                id: 2,
                type: "title",
                content: "Низнаю"
            },
            {
                id: 3,
                type: "img",
                content: information4_1
            },
            {
                id: 4,
                type: "subtitle",
                content: "Cool"
            },
            {
                id: 5,
                type: "img",
                content: information4_2
            }
        ]
    },
    {
        id: 5,
        name: "5",
        img: information5_0,
        title: "Что умеет официальное приложение и зачем для его использования привязывать авто к аккаунту Tesla?",
        subtitle: "Как известно, Tesla внедряет в свои авто самые современные технологии. Как пример – единственный по истине умный и самостоятельный автопилот. Также, компания Tesla выпустила официальное мобильное приложение для управления электромобилем со смартфона. О том, как им пользоваться мы расскажем в этой статье.",
        more: [
            {
                id: 1,
                type: "mainTitle",
                content: "Внимание"
            },
            {
                id: 2,
                type: "title",
                content: "Ура"
            },
            {
                id: 3,
                type: "img",
                content: information5_1
            },
            {
                id: 4,
                type: "subtitle",
                content: "Да"
            },
            {
                id: 5,
                type: "img",
                content: information5_2
            }
        ]
    },
    {
        id: 6,
        name: "6",
        img: information6_0,
        title: "Ого что же это",
        subtitle: "Собака луна чтооооооо",
        more: [
            {
                id: 1,
                type: "mainTitle",
                content: "1234567890"
            },
            {
                id: 2,
                type: "title",
                content: "Смотрите"
            },
            {
                id: 3,
                type: "img",
                content: information6_1
            },
            {
                id: 4,
                type: "subtitle",
                content: "Лучше не смотрите"
            },
            {
                id: 5,
                type: "img",
                content: information6_2
            }
        ]
    }
]