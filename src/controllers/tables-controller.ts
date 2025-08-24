import { Request, Response, NextFunction } from "express";
import { knex } from "@/database/knex";

class TablesController {
  async index(req: Request, res: Response, next: NextFunction){
    try {
      const table = await knex<TableRepository>("tables").select().orderBy("table_number")

      return res.json(table)
    } catch (error) {
      next(error);
    }
  }
}

export { TablesController };