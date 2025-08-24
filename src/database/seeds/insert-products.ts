import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("products").del();

    // Inserts seed entries
    await knex("products").insert([
        {name: "Ala minuta P", price: 18.90},
        {name: "Ala minuta M", price: 22.50},
        {name: "Ala minuta G", price: 28.50},
        {name: "Refrigerante 350ml", price: 5.99},
        {name: "Nhoque quatro queijo", price: 35},
        {name: "Porção de fritas", price: 25.95},
        {name: "Suco de laranja", price: 7.50},
        {name: "Escondidinho de carne", price: 29.90}
    ]);
};
