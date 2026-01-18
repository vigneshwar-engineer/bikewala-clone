const bikes = [
    {
        id: 1,
        name: "Royal Enfield Classic 350",
        price: "₹ 1.93 Lakh",
        img: "https://image2url.com/r2/default/images/1768583976325-1f617159-2fa4-4858-8c52-af5be4e9c01c.jpg",
        brand: "Royal Enfield",
        type: "Cruiser",
        engine: "349 cc",
        mileage: "41.55 kmpl",
        power: "20.2 bhp",
        weight: "195 kg"
    },
    {
        id: 2,
        name: "Yamaha MT 15 V2",
        price: "₹ 1.68 Lakh",
        img: "https://image2url.com/r2/default/images/1768584271444-b2bcbd7f-43fd-438f-8f3d-a95448d1cf00.jpg",
        brand: "Yamaha",
        type: "Street",
        engine: "155 cc",
        mileage: "56.87 kmpl",
        power: "18.1 bhp",
        weight: "139 kg"
    },
    {
        id: 3,
        name: "TVS Raider 125",
        price: "₹ 95,219",
        img: "https://image2url.com/r2/default/images/1768584461011-f02b8ae0-f034-48cc-91ea-299124a29a9d.jpg",
        brand: "TVS",
        type: "Commuter",
        engine: "124.8 cc",
        mileage: "56.7 kmpl",
        power: "11.2 bhp",
        weight: "123 kg"
    },
    {
        id: 4,
        name: "Royal Enfield Hunter 350",
        price: "₹ 1.49 Lakh",
        img: "https://image2url.com/r2/default/images/1768584712443-56adb9cc-d98b-4b5b-a606-0119762ff7b3.jpg",
        brand: "Royal Enfield",
        type: "Street",
        engine: "349 cc",
        mileage: "36.2 kmpl",
        power: "20.2 bhp",
        weight: "177 kg"
    },
    {
        id: 5,
        name: "Bajaj Pulsar N160",
        price: "₹ 1.30 Lakh",
        img: "https://image2url.com/r2/default/images/1768585065393-0a065c11-ddf3-4e97-8026-d576d86ccf56.jpg",
        brand: "Bajaj",
        type: "Street",
        engine: "164.82 cc",
        mileage: "50 kmpl",
        power: "15.68 bhp",
        weight: "152 kg"
    },
    {
        id: 6,
        name: "KTM 390 Duke",
        price: "₹ 2.97 Lakh",
        img: "https://image2url.com/r2/default/images/1768585235587-df2b18ff-8c46-4560-8233-42f7e3d695c1.jpg",
        brand: "KTM",
        type: "Sports",
        engine: "373.2 cc",
        mileage: "28.9 kmpl",
        power: "42.9 bhp",
        weight: "171 kg"
    },
    {
        id: 7,
        name: "Hero Splendor Plus",
        price: "₹ 75,141",
        img: "https://image2url.com/r2/default/images/1768585351431-0898d18e-1735-4ce7-8747-03462b14c3fe.jpg",
        brand: "Hero",
        type: "Commuter",
        engine: "97.2 cc",
        mileage: "60 kmpl",
        power: "7.91 bhp",
        weight: "112 kg"
    },
    {
        id: 8,
        name: "Jawa 42",
        price: "₹ 2.0 Lakh",
        img: "https://image2url.com/r2/default/images/1768585465635-67cf0dc7-4189-48c0-af1f-cad9a5db53c9.jpg",
        brand: "Jawa",
        type: "Cruiser",
        engine: "293 cc",
        mileage: "37.5 kmpl",
        power: "26.95 bhp",
        weight: "172 kg"
    },
    {
        id: 9,
        name: "Royal Enfield Continental GT 650",
        price: "₹ 3,52,686",
        img: "https://image2url.com/r2/default/images/1768586119539-42f2d0c7-dbe1-48b6-82d7-c4de7637dcb1.jpg",
        brand: "Royal Enfield",
        type: "Cafe-Racer",
        engine: "648 cc",
        mileage: "25-27.5 kmpl",
        power: "47 bhp",
        weight: "210 kg"
    },
    {
        id: 10,
        name: "Royal Enfield Guerrilla 450",
        price: "₹ 2.56 lakh",
        img: "https://image2url.com/r2/default/images/1768586792730-9bf6adce-aeb1-45e8-8987-a03fcf9783a3.jpg",
        brand: " Royal Enfield",
        type: "Roadster",
        engine: "452 cc",
        mileage: "29-30 kmpl",
        power: "40 bhp",
        weight: "185 kg"
    },
    {
        id: 11,
        name: "Royal Enfield Himalayan 450",
        price: "₹3.05 lakh",
        img: "https://image2url.com/r2/default/images/1768587143319-f5a991d0-909a-4f10-9c2e-37148f9ff0c4.jpg",
        brand: "Royal Enfield",
        type: "Adventure",
        engine: "452 cc",
        mileage: "29-30 kmpl",
        power: "40 bhp",
        weight: "196 kg"
    },
    {
        id: 12,
        name: "Royal Enfield Bear 650",
        price: "₹3.75 lakh",
        img: "https://image2url.com/r2/default/images/1768587476394-42bfa0c9-a909-43c3-9e4c-1cfd23c21f9e.jpg",
        brand: "Royal Enfield",
        type: "Scrambler",
        engine: "648 cc",
        mileage: "22-25 kmpl",
        power: "47 bhp",
        weight: "216 kg"
    },
    {
        id: 13,
        name: "Royal Enfield Shotgun 650",
        price: "₹3.97 lakh",
        img: "https://image2url.com/r2/default/images/1768588064857-bf78d4a7-d961-4907-8430-09aa6257d52c.jpg",
        brand: "Royal Enfield",
        type: "Neo-retro Roadster/Bobber-style",
        engine: "648 cc",
        mileage: "22 kmpl",
        power: "47 bhp",
        weight: "240 kg"

    },
    {
        id: 14,
        name: "Yamaha XSR 155",
        price: "1.51 lakhs",
        img: "https://image2url.com/r2/default/images/1768643166247-b162860c-6b5c-462b-aea1-09702338ab35.jpg",
        brand: "Yamaha",
        type: "Neo-retro roadster",
        engine: "155 cc",
        mileage: "48.5 kmpl",
        power: "18.1 bhp",
        weight: "137 kg"
    },
    {
        id: 15,
        name: "Yamaha R15 V4",
        price: "1.67 lakh",
        img: "https://image2url.com/r2/default/images/1768643958167-88ec555f-1d9c-410f-9c39-23e13659fbb2.jpg",
        brand: "Yamaha",
        type: "Sports",
        engine: "155 cc",
        mileage: "51 kmpl",
        power: "18.1 bhp",
        weight: "141 kg"
    },
    {
        id: 16,
        name: "Yamaha FZ-X Hybrid",
        price: "1.4 lakh",
        img: "https://image2url.com/r2/default/images/1768644441497-ef4a5597-fa6f-4860-8672-2f39033dbd31.jpg",
        brand: "Yamaha",
        type: "hybrid non-retro",
        engine: "149 cc",
        mileage: "51 kmpl",
        power: "12.4 bhp",
        weight: "141 kg"
    },
    {
        id: 17,
        name: "Honda CBR 650R",
        price: "11.15 lakh",
        img: "https://image2url.com/r2/default/images/1768645588755-a109fe32-371f-4330-9d5b-68aeb4e5193e.jpg",
        brand: "Honda",
        type: "sports",
        engine: "649 cc",
        mileage: "20 kmpl",
        power: "93.8 bhp",
        weight: "210 kg"
    }

]

const brands = [
    { name: "Royal Enfield", logo: "royal-enfield" },
    { name: "Yamaha", logo: "yamaha" },
    { name: "TVS", logo: "tvs" },
    { name: "Bajaj", logo: "bajaj" },
    { name: "KTM", logo: "ktm" },
    { name: "Hero", logo: "hero" },
    { name: "Honda", logo: "honda" },
    { name: "Suzuki", logo: "suzuki" }
];
