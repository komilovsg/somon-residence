import data from "../../data/apartments.json";

export type Apartment = {
  id: string;
  floor: number;
  rooms: number;
  area: number;
  price: number;
  status: "свободна" | "продана";
};

export const apartments = data as Apartment[];

export const FLOORS = 10;

export const apartmentsOnFloor = (floor: number) =>
  apartments.filter((a) => a.floor === floor);

export const formatPrice = (value: number) =>
  `${new Intl.NumberFormat("ru-RU")
    .format(value)
    .replace(/[  ]/g, " ")} сомони`;

export const withRenovation = (price: number) =>
  Math.round((price * 1.15) / 1000) * 1000;
