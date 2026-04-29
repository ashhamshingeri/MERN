type phone = {
  phoneBrand: string;
  phoneModel: string;
  phonePrice: number;
  phoneBatteryLife: string;
};

type laptop = {
  laptopBrand: string;
  laptopModel: string;
  laptopPrice: number;
  laptopBatteryLife: string;
};

type myDevices = phone & laptop;

let device: myDevices = {
  phoneBrand: "Samsung",
  phoneModel: "S25 Ultra",
  phonePrice: 150000,
  phoneBatteryLife: "24 hours",
  laptopBrand: "Asus",
  laptopModel: "TUF Gaming A15",
  laptopPrice: 80000,
  laptopBatteryLife: "6 hours",
};

console.log("My Devices:");
console.log(device);
